"use client";

import { motion } from "framer-motion";
import { Bot, Heart } from "lucide-react";
import type { ChatMessage } from "@/lib/types";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const [firstSentence, ...rest] = message.content.split(/(?<=\.)\s/);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div className={`flex max-w-[86%] gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
        {!isUser ? (
          <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white">
            <Bot size={14} strokeWidth={1.8} />
          </div>
        ) : null}
        <div>
          <div
            className={`relative px-4 py-3 text-sm leading-[1.6] ${
              isUser
                ? "rounded-[16px_4px_16px_16px] bg-[var(--accent-primary)] text-white"
                : "rounded-[4px_16px_16px_16px] border border-[var(--border)] bg-white text-[var(--text-primary)] shadow-sm"
            }`}
          >
            {!isUser && firstSentence ? (
              <p className="font-display text-sm leading-[1.6] text-[var(--text-primary)]">
                {firstSentence}
                {rest.length > 0 ? " " : ""}
                <span className="font-sans text-sm text-[var(--text-primary)]">{rest.join(" ")}</span>
                {message.streaming ? <span className="stream-cursor text-[var(--accent-primary)]">|</span> : null}
              </p>
            ) : (
              <p>
                {message.content}
                {message.streaming ? <span className="stream-cursor text-white">|</span> : null}
              </p>
            )}
            <div className="absolute -top-4 right-3 hidden gap-1 rounded-full border border-[var(--border)] bg-white p-1 opacity-0 shadow-sm group-hover:flex group-hover:opacity-100">
              <button className="grid h-6 w-6 place-items-center rounded-full text-[var(--text-tertiary)] hover:bg-[var(--accent-primary-light)] hover:text-[var(--accent-primary)]" aria-label="React with heart">
                <Heart size={13} />
              </button>
            </div>
          </div>
          <p className={`mt-1 font-mono text-[10px] ${isUser ? "text-right text-white/70" : "text-left text-[var(--text-tertiary)]"}`}>
            {message.timestamp}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
