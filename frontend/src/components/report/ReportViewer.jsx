import { useState } from "react";
import Link from "next/link";
import { GitCompare, MessageSquare, Share2 } from "lucide-react";
import ExecutiveSummary from "./ExecutiveSummary";
import CompetitiveLandscape from "./CompetitiveLandscape";
import SwotAnalysis from "./SwotAnalysis";
import IntelligenceTimeline from "./IntelligenceTimeline";
import MarketTrendsChart from "./MarketTrendsChart";
import StrategicRecommendations from "./StrategicRecommendations";
import ConfidenceGauge from "./ConfidenceGauge";
import ExportButtons from "./ExportButtons";
import SentimentPanel from "./SentimentPanel";
import FinancialPanel from "./FinancialPanel";
import DiffBadge from "./DiffBadge";
import OnePager from "./OnePager";
import OnePagerToggle from "./OnePagerToggle";
import ChatPanel from "./ChatPanel";

export default function ReportViewer({ report, competitors = [], events = [] }) {
  const [mode, setMode] = useState("full");
  const [chatOpen, setChatOpen] = useState(false);

  if (!report) return null;

  const sentiment = report.sentiment_summary
    ? Object.entries(report.sentiment_summary).map(([company, data]) => ({
        company,
        score: data.overall_score,
        label: data.overall_label,
        distribution: data.distribution,
        drivers: data.drivers,
        summary: data.summary,
        articles: data.articles,
      }))
    : [];

  const financials = report.financial_summary
    ? Object.entries(report.financial_summary).map(([company, data]) => ({
        company,
        ...data,
      }))
    : [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="page-title">{report.title}</h1>
            {report.diff_significance != null && report.diff_significance > 0 && (
              <DiffBadge
                reportId={report.id}
                significance={report.diff_significance}
              />
            )}
          </div>
          <p className="page-subtitle">
            Generated intelligence report · Confidence {report.confidence_score ?? "—"}/100
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OnePagerToggle mode={mode} onChange={setMode} />
          <button
            className="btn-secondary btn-sm"
            onClick={() => setChatOpen((v) => !v)}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Chat
          </button>
          <Link href="/compare" className="btn-secondary btn-sm">
            <GitCompare className="h-3.5 w-3.5" />
            Compare
          </Link>
          <button
            className="btn-secondary btn-sm"
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
          >
            <Share2 className="h-3.5 w-3.5" />
            Copy link
          </button>
          {/* Pass competitors and events to ExportButtons for the PDF */}
          <ExportButtons 
            report={report} 
            competitors={competitors} 
            events={events} 
          />
        </div>
      </div>

      {/* Body — Full vs One-Pager vs Chat */}
      <div className={chatOpen ? "grid gap-6 lg:grid-cols-[1fr_380px]" : ""}>
        <div className="space-y-6">
          {mode === "onepager" ? (
            <OnePager reportId={report.id} />
          ) : (
            <>
              <ConfidenceGauge value={report.confidence_score} />
              <ExecutiveSummary text={report.executive_summary} />
              <CompetitiveLandscape competitors={competitors} />
              <SwotAnalysis swot={report.swot_analysis || {}} />
              {financials.length > 0 && (
                <FinancialPanel financials={financials} />
              )}
              {sentiment.length > 0 && (
                <SentimentPanel sentiment={sentiment} />
              )}
              <IntelligenceTimeline events={events} />
              <MarketTrendsChart trends={report.trends} />
              <StrategicRecommendations data={report.recommendations} />
            </>
          )}
        </div>

        {chatOpen && (
          <div>
            <ChatPanel reportId={report.id} onClose={() => setChatOpen(false)} />
          </div>
        )}
      </div>
    </div>
  );
}