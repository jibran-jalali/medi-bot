"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { LeftPanel } from "@/components/LeftPanel";
import { RightPanel } from "@/components/RightPanel";

export function MediAssistApp() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 800);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <main className="grid h-screen place-items-center bg-[var(--bg-app)]">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            className="h-16 w-16 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-sm"
          />
          <div className="h-1.5 w-40 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
            <motion.div
              className="h-full rounded-full bg-[var(--accent-primary)]"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--bg-app)] text-[var(--text-primary)]">
      <LeftPanel />
      <ChatPanel />
      <RightPanel />
    </div>
  );
}
