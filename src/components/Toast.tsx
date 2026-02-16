"use client";

import { useEffect } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg animate-slide-up",
        "bg-[var(--bg-overlay)] border",
        type === "success" ? "border-[var(--color-success)]" : "border-[var(--color-error)]"
      )}
    >
      {type === "success" ? (
        <CheckCircle className="w-5 h-5 text-[var(--color-success)]" />
      ) : (
        <XCircle className="w-5 h-5 text-[var(--color-error)]" />
      )}
      <span className="text-sm font-medium text-[var(--text-primary)]">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 p-1 hover:bg-[var(--bg-hover)] rounded transition-colors"
      >
        <X className="w-4 h-4 text-[var(--text-secondary)]" />
      </button>
    </div>
  );
}