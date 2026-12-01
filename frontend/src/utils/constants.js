export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const RESEARCH_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
  CANCELLED: "cancelled",
};

export const STATUS_LABELS = {
  pending: "Pending",
  processing: "Processing",
  completed: "Completed",
  failed: "Failed",
  cancelled: "Cancelled",
};

export const EVENT_TYPE_LABELS = {
  product_launch: "Product Launch",
  funding: "Funding",
  partnership: "Partnership",
  acquisition: "Acquisition",
  hiring: "Hiring",
  pricing_change: "Pricing Change",
  leadership_change: "Leadership Change",
  expansion: "Expansion",
  layoff: "Layoff",
  legal: "Legal",
  market_trend: "Market Trend",
  other: "Other",
};

export const SIGNIFICANCE_COLORS = {
  critical: "bg-danger-500",
  high: "bg-warning-500",
  medium: "bg-primary-500",
  low: "bg-success-500",
};

export const SENTIMENT_LABELS = {
  positive: "Positive",
  neutral: "Neutral",
  negative: "Negative",
};

export const SENTIMENT_BADGES = {
  positive: "badge-success",
  neutral: "badge-neutral",
  negative: "badge-danger",
};

export const SCHEDULE_FREQUENCIES = ["daily", "weekly", "monthly"];