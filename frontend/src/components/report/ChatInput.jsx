import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

const SUGGESTIONS = [
  "Who has the strongest funding position?",
  "Summarize the top threats.",
  "Which competitor is growing fastest?",
  "What are the biggest opportunities?",
];

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e?.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue("");
  };

  return (
    <div className="space-y-2">
      {!disabled && (
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setValue(s)}
              className="rounded-full border border-onyx-200 bg-white px-2.5 py-1 text-[11px] font-medium text-onyx-600 transition-colors hover:border-primary-300 hover:text-primary-600 dark:border-onyx-800 dark:bg-onyx-900 dark:text-onyx-400 dark:hover:border-primary-800"
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={submit} className="flex items-end gap-2">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit(e);
            }
          }}
          rows={1}
          placeholder="Ask a question about this report…"
          className="input min-h-[42px] resize-none py-2.5"
          disabled={disabled}
        />
        <button
          type="submit"
          className="btn-primary shrink-0"
          disabled={disabled || !value.trim()}
          aria-label="Send"
        >
          {disabled ? (
            <Sparkles className="h-4 w-4 animate-pulse" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </form>
    </div>
  );
}