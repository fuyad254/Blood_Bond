"use client";

import { useEffect } from "react";
import { toast } from "react-hot-toast";

/** Fires a one-time toast when a server-rendered payment status page mounts. */
export function PaymentToast({
  type,
  message,
}: {
  type: "success" | "error" | "info";
  message: string;
}) {
  useEffect(() => {
    const id = `payment-${type}`;
    if (type === "success") {
      toast.success(message, { id });
    } else if (type === "error") {
      toast.error(message, { id });
    } else {
      toast(message, { id, icon: "ℹ️" });
    }
  }, [type, message]);

  return null;
}
