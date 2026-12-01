import { Check, Circle } from "lucide-react";

export default function ResearchTimeline({ agents = [] }) {
  const currentIndex = agents.findIndex((a) => a.status === "running");
  const completedCount = agents.filter((a) => a.status === "completed").length;

  return (
    <div className="card">
      <h2 className="card-section-title">Pipeline Progress</h2>
      <ol className="relative space-y-4 border-l border-onyx-200 pl-6 dark:border-onyx-800">
        {agents.map((a, i) => {
          const isCompleted = a.status === "completed";
          const isRunning = a.status === "running";
          const isDone = isCompleted || i < completedCount;

          return (
            <li key={a.id} className="relative">
              <span
                className={`absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white dark:ring-onyx-900 ${
                  isCompleted
                    ? "bg-success-500 text-white"
                    : isRunning
                    ? "bg-primary-500 text-white"
                    : "bg-onyx-200 text-onyx-500 dark:bg-onyx-800 dark:text-onyx-400"
                }`}
              >
                {isCompleted ? (
                  <Check className="h-3 w-3" strokeWidth={3} />
                ) : isRunning ? (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                ) : (
                  <Circle className="h-2 w-2 fill-current" />
                )}
              </span>
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDone || isRunning
                      ? "text-onyx-900 dark:text-white"
                      : "text-onyx-400 dark:text-onyx-600"
                  }`}
                >
                  {a.label}
                </p>
                <p className="text-xs text-onyx-500 dark:text-onyx-400">
                  {a.desc}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}