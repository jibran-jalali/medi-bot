export function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-[4px_16px_16px_16px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 shadow-sm">
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--text-tertiary)]" />
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--text-tertiary)]" />
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--text-tertiary)]" />
    </div>
  );
}
