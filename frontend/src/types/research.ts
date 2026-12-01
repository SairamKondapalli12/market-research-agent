export interface ResearchRequest {
  id: string;
  user_id: string;
  company_name: string;
  industry?: string;
  research_depth: "quick" | "standard" | "deep";
  status: "pending" | "processing" | "completed" | "failed" | "cancelled";
  progress: number;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

export interface ResearchRequestCreate {
  company_name: string;
  industry?: string;
  known_competitors?: string[];
  research_depth: "quick" | "standard" | "deep";
}