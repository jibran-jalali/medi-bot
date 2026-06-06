"use client";

import { FormEvent, useEffect, useState } from "react";
import { Paperclip, SendHorizonal, Smile } from "lucide-react";

interface ChatInputProps {
  disabled?: boolean;
  onSend: (message: string) => void;
}

const placeholders = [
  "Ask about our doctors...",
  "Book an appointment...",
  "Check clinic hours...",
  "Describe your symptoms..."
];

export function ChatInput({ disabled = false, onSend }: ChatInputProps) {
  const [value, setValue] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPlaceholderIndex((current) => (current + 1) % placeholders.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();

    if (!trimmed || disabled) {
      return;
    }

    onSend(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={submit} className="sticky bottom-0 z-20 border-t border-[var(--border)] bg-[var(--bg-app)] px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
      <div className="relative mx-auto flex h-[52px] max-w-4xl items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 shadow-sm">
        {value.length >= 80 ? (
          <span className="absolute -top-5 right-5 text-[11px] text-[var(--text-tertiary)]">{value.length}/500</span>
        ) : null}
        <button type="button" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)]" aria-label="Attach file">
          <Paperclip size={16} />
        </button>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value.slice(0, 500))}
          placeholder={placeholders[placeholderIndex]}
          disabled={disabled}
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)] disabled:opacity-60"
        />
        <button type="button" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-2)]" aria-label="Open emoji picker">
          <Smile size={16} />
        </button>
        <button
          disabled={!value.trim() || disabled}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--accent-primary)] text-white hover:shadow-[0_4px_12px_rgba(29,106,229,0.35)] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          <SendHorizonal size={18} />
        </button>
      </div>
    </form>
  );
}
