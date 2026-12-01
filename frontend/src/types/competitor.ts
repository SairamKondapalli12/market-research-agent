export interface Competitor {
  id: string;
  request_id: string;
  name: string;
  website?: string;
  description?: string;
  market_share_estimate?: string;
  headquarters?: string;
  founded_year?: string;
  is_direct?: boolean;
  created_at: string;
}