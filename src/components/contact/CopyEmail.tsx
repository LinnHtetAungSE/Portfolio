"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  return (
    <>
      <button className="action action-secondary" type="button" onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setStatus("Email copied.");
        } catch {
          setStatus("Select the email address to copy it.");
        }
      }}>
        <Copy size={16} aria-hidden="true" /> Copy email
      </button>
      <p role="status" className="form-status">{status}</p>
    </>
  );
}
