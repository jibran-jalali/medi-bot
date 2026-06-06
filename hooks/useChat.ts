"use client";

import { useCallback, useMemo, useState } from "react";
import type { ApiMessage, ChatMessage, GuidedStage } from "@/lib/types";

const timeStamp = () =>
  new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(new Date());

const createMessage = (role: ChatMessage["role"], content: string, streaming = false): ChatMessage => ({
  id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
  role,
  content,
  timestamp: timeStamp(),
  streaming
});

export function useChat(stage: GuidedStage) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiMessages: ApiMessage[] = useMemo(
    () => messages.filter((message) => message.content.trim()).map(({ role, content }) => ({ role, content })),
    [messages]
  );

  const addAssistantMessage = useCallback((content: string) => {
    setMessages((current) => [...current, createMessage("assistant", content)]);
  }, []);

  const addUserMessage = useCallback((content: string) => {
    setMessages((current) => [...current, createMessage("user", content)]);
  }, []);

  const sendFreeChatMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();

      if (!trimmed || isStreaming) {
        return;
      }

      setError(null);
      const userMessage = createMessage("user", trimmed);
      const assistantMessage = createMessage("assistant", "", true);
      const requestMessages = [...apiMessages, { role: "user" as const, content: trimmed }];

      setMessages((current) => [...current, userMessage, assistantMessage]);
      setIsStreaming(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: requestMessages, stage })
        });

        if (!response.ok || !response.body) {
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(payload?.error ?? "MediAssist could not respond. Please try again.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }

          const text = decoder.decode(value, { stream: true });
          setMessages((current) =>
            current.map((message) =>
              message.id === assistantMessage.id ? { ...message, content: message.content + text } : message
            )
          );
        }

        setMessages((current) =>
          current.map((message) => (message.id === assistantMessage.id ? { ...message, streaming: false } : message))
        );
      } catch (caught) {
        const message = caught instanceof Error ? caught.message : "MediAssist could not respond. Please try again.";
        setError(message);
        setMessages((current) =>
          current.map((item) =>
            item.id === assistantMessage.id
              ? {
                  ...item,
                  content: "I could not connect to the AI service right now. The clinic team can still help at 021-3580-XXXX.",
                  streaming: false
                }
              : item
          )
        );
      } finally {
        setIsStreaming(false);
      }
    },
    [apiMessages, isStreaming, stage]
  );

  return {
    messages,
    setMessages,
    addAssistantMessage,
    addUserMessage,
    sendFreeChatMessage,
    isStreaming,
    error
  };
}
