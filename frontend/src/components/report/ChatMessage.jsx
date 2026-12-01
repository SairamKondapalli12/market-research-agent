import clsx from "clsx";
import { Bot, ExternalLink, User } from "lucide-react";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";
  return (
    <div className={clsx("flex gap-3", isUser && "flex-row-reverse")}>
      <div
        className={clsx(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
          isUser
            ? "bg-primary-600 text-white"
            : "bg-onyx-100 text-onyx-700 dark:bg-onyx-800 dark:text-onyx-300"
        )}
      >
        {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
      </div>
      <div className={clsx("max-w-[85%] space-y-2", isUser && "items-end")}>
        <div
          className={clsx(
            "rounded-xl px-3.5 py-2.5 text-sm leading-relaxed",
            isUser
              ? "bg-primary-600 text-white"
              : "bg-onyx-100 text-onyx-900 dark:bg-onyx-800 dark:text-onyx-100"
          )}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        {Array.isArray(message.sources) && message.sources.length > 0 && (
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-onyx-500">Sources</p>
            {message.sources.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400"
              >
                <ExternalLink className="h-3 w-3" />
                <span className="truncate">{s.title || s.url}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}