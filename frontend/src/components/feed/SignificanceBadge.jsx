import { significanceLabel } from "@/utils/formatters";

const COLORS = {
  critical: "badge-danger",
  high: "badge-warning",
  medium: "badge-primary",
  low: "badge-neutral",
};

export default function SignificanceBadge({ score = 0 }) {
  const label = significanceLabel(score);
  return (
    <span className={COLORS[label]}>
      {score}/10 · {label}
    </span>
  );
}