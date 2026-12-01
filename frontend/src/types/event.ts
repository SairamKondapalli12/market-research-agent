export interface IntelligenceEvent {
  id: string;
  request_id: string;
  company: string;
  event_type: string;
  title?: string;
  description?: string;
  significance: number;
  source_url?: string;
  event_date?: string;
  created_at: string;
}