"use client";

import { Toaster } from "react-hot-toast";

/** Global react-hot-toast container styled to match the Blood Bond theme. */
export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      gutter={12}
      containerStyle={{ top: 24, right: 24 }}
      toastOptions={{
        duration: 4000,
        style: {
          background: "#ffffff",
          color: "#3b1414",
          border: "1px solid oklch(0.91 0.012 25)",
          borderRadius: "14px",
          boxShadow: "0 12px 32px -12px rgba(120, 20, 20, 0.25)",
          fontSize: "14px",
          fontWeight: 500,
          padding: "12px 16px",
        },
        success: {
          iconTheme: { primary: "#c83f3f", secondary: "#ffffff" },
        },
        error: {
          iconTheme: { primary: "#dc2626", secondary: "#ffffff" },
        },
      }}
    />
  );
}
