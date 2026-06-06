"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Lock, Maximize2, Minimize2, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { clinicData } from "@/lib/clinicData";
import { useChat } from "@/hooks/useChat";
import { useStage } from "@/hooks/useStage";
import { BookingFlow } from "@/components/BookingFlow";
import { ChatInput } from "@/components/ChatInput";
import { DoctorFinder } from "@/components/DoctorFinder";
import { IntentCards } from "@/components/IntentCards";
import { MedicalCross } from "@/components/MedicalCross";
import { MessageBubble } from "@/components/MessageBubble";
import { QuickReplies } from "@/components/QuickReplies";
import { TypingIndicator } from "@/components/TypingIndicator";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import type { Doctor, GuidedStage } from "@/lib/types";

function useSessionTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainingSeconds = (seconds % 60).toString().padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}

function BotHeader() {
  const timer = useSessionTimer();

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-white px-4 py-3">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--accent-primary)] text-white">
            <Bot size={18} strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-[var(--text-primary)]">MediAssist AI</h2>
            <p className="truncate text-xs text-[var(--text-tertiary)]">Kareem Medical Center</p>
          </div>
        </div>

        <div className="hidden font-mono text-[13px] text-[var(--text-tertiary)] sm:block">{timer}</div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs text-[var(--text-secondary)] md:flex">
            <Lock size={12} />
            Secure & Private
          </span>
          <button className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]" aria-label="Minimize">
            <Minimize2 size={15} />
          </button>
          <button className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]" aria-label="Fullscreen">
            <Maximize2 size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}

function quickRepliesFor(stage: GuidedStage): string[] {
  if (stage.startsWith("booking")) {
    return ["What are the fees?", "Talk to a human", "Clinic timings"];
  }

  if (stage.startsWith("doctor")) {
    return ["Book with this doctor", "What are the fees?", "Is this urgent?"];
  }

  return ["Book an appointment", "What are the fees?", "Talk to a human"];
}

export function ChatPanel() {
  const stageState = useStage();
  const { stage, setStage, booking, updateBooking, selectedConcern, setSelectedConcern } = stageState;
  const { messages, addAssistantMessage, addUserMessage, sendFreeChatMessage, isStreaming, error } = useChat(stage);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, stage, booking, selectedConcern]);

  const hasMessages = messages.length > 0;
  const quickReplies = useMemo(() => quickRepliesFor(stage), [stage]);

  const startConversation = () => {
    addUserMessage("Hello");
    addAssistantMessage("Welcome to Kareem Medical Center! I'm here to help you. What brings you in today?");
    setStage("intent");
  };

  const handleIntent = (intent: "book" | "doctor" | "info" | "emergency") => {
    if (intent === "book") {
      addUserMessage("Book Appointment");
      addAssistantMessage("Of course. Please choose the specialty you would like to visit.");
      setStage("booking_specialty");
      return;
    }

    if (intent === "doctor") {
      addUserMessage("Find a Doctor");
      addAssistantMessage("Which health concern are you dealing with?");
      setStage("doctor_concern");
      return;
    }

    if (intent === "emergency") {
      addUserMessage("Emergency Help");
      addAssistantMessage(`For emergencies, please call ${clinicData.emergency_number} now. Please call now, do not wait.`);
      setStage("free_chat");
      return;
    }

    addUserMessage("Clinic Info");
    addAssistantMessage(
      `${clinicData.name} is located at ${clinicData.address}. We are open Mon-Fri 9am-8pm and Saturday 10am-6pm. You can reach us at ${clinicData.phone}. Is there anything else I can help you with?`
    );
    setStage("free_chat");
  };

  const bookDoctorFromFinder = (doctor: Doctor) => {
    updateBooking({ specialty: doctor.specialty, doctorId: doctor.id });
    addUserMessage(`Book with ${doctor.name}`);
    addAssistantMessage("Perfect. Please select a preferred appointment date.");
    setStage("booking_date");
  };

  const sendMessage = (content: string) => {
    if (content === "Book an appointment" || content === "Book with this doctor") {
      addUserMessage(content);
      addAssistantMessage("Of course. Please choose the specialty you would like to visit.");
      setStage("booking_specialty");
      return;
    }

    if (content === "Talk to a human") {
      addUserMessage(content);
      addAssistantMessage("You can reach our team directly at 021-XXXX-XXXX - they're available Mon-Sat, 9am-8pm.");
      setStage("free_chat");
      return;
    }

    setStage("free_chat");
    void sendFreeChatMessage(content);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.1, ease: "easeOut" }}
      className="flex h-screen min-w-0 flex-1 flex-col bg-[var(--bg-app)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[10px] border border-[var(--border)] bg-white shadow-sm">
            <MedicalCross size={26} />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight">{clinicData.name}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{clinicData.tagline}</p>
          </div>
        </div>
        <ShieldCheck className="text-[var(--accent-primary)]" size={20} />
      </div>

      <BotHeader />

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto scroll-smooth px-4 py-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {stage === "welcome" ? (
            <WelcomeScreen onStart={startConversation} />
          ) : (
            <>
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
              </AnimatePresence>

              {stage === "intent" ? <IntentCards onSelect={handleIntent} /> : null}

              {stage.startsWith("booking") ? (
                <BookingFlow
                  stage={stage}
                  booking={booking}
                  setStage={setStage}
                  updateBooking={updateBooking}
                  onUserMessage={addUserMessage}
                  onBotMessage={addAssistantMessage}
                />
              ) : null}

              {stage === "doctor_concern" || stage === "doctor_results" ? (
                <DoctorFinder
                  selectedConcern={selectedConcern}
                  setSelectedConcern={(concern) => {
                    setSelectedConcern(concern);
                    setStage("doctor_results");
                  }}
                  onUserMessage={addUserMessage}
                  onBotMessage={addAssistantMessage}
                  onBook={bookDoctorFromFinder}
                />
              ) : null}

              {isStreaming ? <TypingIndicator /> : null}

              {hasMessages && stage !== "intent" && !isStreaming ? (
                <QuickReplies replies={quickReplies} onReply={sendMessage} />
              ) : null}

              {error ? <p className="text-xs text-amber-200">{error}</p> : null}
            </>
          )}
        </div>
      </div>

      {stage !== "welcome" ? <ChatInput disabled={isStreaming} onSend={sendMessage} /> : null}
    </motion.main>
  );
}
