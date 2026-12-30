"use client";

import * as React from "react";
import { LoaderCircle, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { toast } from "react-hot-toast";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { sendChatMessage, type ChatHistoryItem } from "@/api/apiCallToBackend";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import markdownStyles from "./chat-markdown.module.css";

// Message shape used by the chat UI.
type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

// Small helper to create a stable unique id for each message.
function createMessageId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// Some backends return literal "\n" characters instead of real newlines.
// Normalize them only when the reply has no real line breaks, so code blocks stay intact.
function normalizeMarkdownReply(text: string) {
  const normalized = text.replace(/\r\n/g, "\n").trim();
  return normalized.includes("\n")
    ? normalized
    : normalized.replace(/\\n/g, "\n");
}

// Safe external link rendering for markdown links; react-markdown strips unsafe URLs by default.
const markdownComponents: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

// Renders markdown responses from the backend (headings, bold, lists, code, tables, etc.).
// remark-gfm adds GitHub Flavored Markdown support (tables, strikethrough, task lists).
// Styles are scoped in chat-markdown.module.css and use the app's theme variables.
function MarkdownMessage({ text }: { text: string }) {
  const normalized = normalizeMarkdownReply(text);

  // If backend returns an empty string, show a safe fallback.
  if (!normalized) {
    return (
      <p className="text-sm text-muted-foreground">No response received.</p>
    );
  }

  return (
    <div className={markdownStyles.markdown}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {normalized}
      </ReactMarkdown>
    </div>
  );
}

// Suggested questions shown when a new chat session starts (no user messages yet).
const suggestedQuestions = [
  "How can I request blood?",
  "How do I become a blood donor?",
  "How can I search for donors?",
  "How can I donate funds on Blood Bond?",
];

export default function ChatWidget() {
  // Session is used to check login state (logged-out users can type but cannot submit).
  const { data: session } = authClient.useSession();

  // UI state.
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: "welcome-message",
      role: "assistant",
      content: "Hi! I am Blood Bond Assistant. How can I help you today?",
    },
  ]);

  // Ref used to auto-scroll to the latest message.
  const messageListRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Auto-scroll when messages change, while loading, or when panel opens.
  React.useEffect(() => {
    if (!isOpen) return;
    const node = messageListRef.current;
    if (!node) return;
    node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  // Focus the input when the chat panel opens.
  React.useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // After response is received (loading ends), re-focus input so user can type again.
  React.useEffect(() => {
    if (!isLoading && isOpen) {
      inputRef.current?.focus();
    }
  }, [isLoading, isOpen]);

  // Allow Escape key to close the chat panel.
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Logged-out users can see/open the chat and type, but they cannot submit messages.
  const isLoggedIn = !!session?.user;

  const [interactionId, setInteractionId] =
    React.useState<string | null>(null);
  // Show suggested questions only for a new session (before the first user message).
  const isNewSession = !messages.some((message) => message.role === "user");

  // Sends a message (typed or a suggested question) to backend and appends the assistant reply.
  const handleSendMessage = async (messageText?: string) => {
    const trimmedMessage = (messageText ?? input).trim();

    // Prevent empty messages, duplicate sends while waiting, and logged-out submission.
    if (!trimmedMessage || isLoading || !isLoggedIn) return;

    // Prepare chat history for backend context (plain text only).
    const history: ChatHistoryItem[] = messages.map((message) => ({
      role: message.role,
      content: message.content,
    }));

    // Add the user message immediately for a responsive UI.
    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: trimmedMessage,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Call the server action which forwards the request to backend.
      const data = await sendChatMessage({
        message: trimmedMessage,
        history,
        previousInteractionId: interactionId,
      });
      setInteractionId(data.interactionId);
      console.log(data);
      // Backend response is markdown text; MarkdownMessage renders it safely.
      const replyText =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply
          : "Sorry, I could not understand the response. Please try again.";

      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: replyText,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch {
      // Show a friendly error message inside chat when API call fails.
      const errorMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: "Sorry, something went wrong. Please try again.",
      };
      setMessages((previous) => [...previous, errorMessage]);
      toast.error("Assistant is unavailable right now. Please try again.");
    } finally {
      // Re-enables input and send button automatically after response (or error).
      setIsLoading(false);
    }
  };

  // Send on Enter (without Shift) for quick chat.
  // Logged-out users can type, but Enter will not submit.
  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!isLoggedIn) return;
      void handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat panel (opens when the circle button is clicked).
          Expanded size: 32rem wide / up to 44rem tall, constrained to viewport. */}
      {isOpen && (
        <div
          className="fixed right-4 bottom-24 z-[60] flex h-[min(44rem,calc(100dvh-8rem))] w-[min(calc(100vw-2rem),32rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:right-6"
          role="dialog"
          aria-label="Blood Bond Assistant chat"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MessageCircle className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Blood Bond Assistant
                </p>
                <p className="text-xs text-muted-foreground">
                  Ask for help with donation and requests
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Message list */}
          <div
            ref={messageListRef}
            className="flex-1 space-y-3 overflow-y-auto bg-muted/20 p-4"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={message.id}
                  className={cn("flex", isUser ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[90%] rounded-2xl px-3.5 py-2.5 shadow-sm",
                      isUser
                        ? "rounded-br-md bg-primary text-primary-foreground"
                        : "rounded-bl-md border border-border bg-background text-foreground"
                    )}
                  >
                    {/* User text is shown as-is; assistant markdown is rendered safely. */}
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                        {message.content}
                      </p>
                    ) : (
                      <MarkdownMessage text={message.content} />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading spinner bubble while backend reply is coming. */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex max-w-[90%] items-center gap-2 rounded-2xl rounded-bl-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground shadow-sm">
                  <LoaderCircle className="size-4 animate-spin text-primary" />
                  <span>Typing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input area */}
          <div className="border-t border-border bg-background p-3">
            {/* Suggested questions for a new chat session. Clicking one sends it to the backend. */}
            {isNewSession && (
              <div className="mb-3 rounded-2xl border border-primary/10 bg-gradient-to-b from-primary/5 to-background p-3">
                <div className="mb-2.5 flex items-center gap-2 px-0.5">
                  <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="size-3" />
                  </span>
                  <p className="text-[11px] font-medium text-muted-foreground">
                    Try asking
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void handleSendMessage(question)}
                      disabled={isLoading || !isLoggedIn}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary/15 bg-background px-3 py-1.5 text-left text-xs text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:border-primary/15 disabled:hover:bg-background disabled:hover:text-foreground disabled:hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-primary/40 transition-colors group-hover:bg-primary group-disabled:bg-primary/40" />
                      <span className="leading-relaxed">{question}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type your message..."
                aria-label="Type your message"
                className="h-10 flex-1 rounded-full border border-input bg-background px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/50"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => void handleSendMessage()}
                // Logged-out users can type, but cannot submit the message.
                // During loading this is disabled, and it becomes enabled automatically after response.
                disabled={isLoading || !input.trim() || !isLoggedIn}
                aria-label="Send message"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <Send className="size-4" />
              </button>
            </div>
            {/* Show sign-in hint for logged-out users. */}
            <p className="mt-2 px-1 text-[11px] text-muted-foreground">
              {isLoggedIn
                ? "Press Enter to send."
                : "Please sign in to send messages."}
            </p>
          </div>
        </div>
      )}

      {/* Floating circle button (bottom-right). */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="fixed right-4 bottom-6 z-[60] inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-[0_10px_24px_-12px_var(--primary)] transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:right-6"
      >
        {/* Circle icon area */}
        <span className="flex size-8 items-center justify-center rounded-full bg-primary-foreground/15">
          {isOpen ? (
            <X className="size-4" />
          ) : (
            <MessageCircle className="size-4" />
          )}
        </span>
        <span className="text-sm font-medium">
          {isOpen ? "Close" : "Chat with us"}
        </span>
      </button>
    </>
  );
}
