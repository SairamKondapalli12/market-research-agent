import { useEffect, useRef } from "react";
import { MessageSquare, X } from "lucide-react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { useReportChat } from "@/hooks/useReportChat";

export default function ChatPanel({ reportId, onClose }) {
  const { messages, loading, asking, ask } = useReportChat(reportId);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, asking]);

  return (
    <aside className="flex h-[calc(100vh-8rem)] w-full flex-col overflow-hidden rounded-2xl border border-onyx-200 bg-white shadow-card lg:w-96 dark:border-onyx-800 dark:bg-onyx-900">
      <header className="flex items-center justify-between border-b border-onyx-200 px-4 py-3 dark:border-onyx-800">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-primary-600" />
          <span className="text-sm font-semibold text-onyx-900 dark:text-white">
            Chat with Report
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="rounded-md p-1 text-onyx-400 hover:bg-onyx-100 hover:text-onyx-700 dark:hover:bg-onyx-800"
            aria-label="Close chat"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto scrollbar-thin px-4 py-4">
        {loading ? (
          <div className="space-y-3">
            <div className="skeleton h-12 w-3/4" />
            <div className="skeleton ml-auto h-12 w-2/3" />
          </div>
        ) : messages.length === 0 ? (
          <div className="rounded-xl border border-dashed border-onyx-200 p-4 text-center dark:border-onyx-800">
            <p className="text-sm font-medium text-onyx-700 dark:text-onyx-300">
              Ask anything about this report
            </p>
            <p className="mt-1 text-xs text-onyx-500 dark:text-onyx-400">
              Answers are grounded in the sources gathered during research.
            </p>
          </div>
        ) : (
          messages.map((m) => <ChatMessage key={m.id} message={m} />)
        )}
        {asking && (
          <div className="flex items-center gap-2 text-xs text-onyx-500">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-primary-500" />
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-primary-500" style={{ animationDelay: "150ms" }} />
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-primary-500" style={{ animationDelay: "300ms" }} />
            </span>
            Thinking…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-onyx-200 p-3 dark:border-onyx-800">
        <ChatInput onSend={ask} disabled={asking} />
      </div>
    </aside>
  );
}