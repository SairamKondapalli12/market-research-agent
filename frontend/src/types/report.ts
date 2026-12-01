export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface ReportSummary {
  id: string;
  title: string;
  confidence_score?: number;
  created_at: string;
}

export interface Report extends ReportSummary {
  request_id: string;
  executive_summary?: string;
  report_content?: string;
  swot_analysis?: Record<string, SwotAnalysis>;
  trends?: { trends: string[] };
  recommendations?: { recommendations: string[] };
  updated_at: string;
}