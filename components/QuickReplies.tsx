"use client";

import { motion } from "framer-motion";

interface QuickRepliesProps {
  replies: string[];
  onReply: (reply: string) => void;
}

export function QuickReplies({ replies, onReply }: QuickRepliesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {replies.slice(0, 3).map((reply, index) => (
        <motion.button
          key={reply}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.06, duration: 0.18 }}
          onClick={() => onReply(reply)}
          className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-light)] hover:text-[var(--accent-primary)]"
        >
          {reply}
        </motion.button>
      ))}
    </div>
  );
}
