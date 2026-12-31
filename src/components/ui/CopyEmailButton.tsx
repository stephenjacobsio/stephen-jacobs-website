"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 px-3 py-2 font-sans text-sm text-gray-700 dark:text-gray-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 focus-visible:ring-2 focus-visible:ring-cyan-500"
      >
        {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {status === "copied" ? "Copied!" : "Copy email"}
      </button>
      <span role="status" className={status === "failed" ? "text-sm text-gray-700 dark:text-gray-300" : "sr-only"}>
        {status === "copied" ? "Email address copied to clipboard." : status === "failed" ? "Couldn't copy automatically. Select the email address to copy it." : ""}
      </span>
    </div>
  );
}
