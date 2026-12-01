import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

// Helper to escape dollar signs so the PDF renderer doesn't break
const escapeText = (text) => {
  if (!text) return "";
  return String(text).replace(/\$/g, "\\$");
};

// Define the Modern Design System
const styles = StyleSheet.create({
  page: { 
    padding: 40, 
    fontFamily: 'Helvetica', 
    backgroundColor: '#fafafa',
    color: '#0f172a' 
  },
  
  // Header Area
  headerContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#0f172a',
    marginBottom: 5 
  },
  subtitle: { 
    fontSize: 10, 
    color: '#64748b' 
  },
  
  // Section Titles
  sectionTitle: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#2563eb', 
    marginTop: 20, 
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },

  // Executive Summary
  summaryCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 15,
  },
  paragraph: { 
    fontSize: 10, 
    lineHeight: 1.6, 
    color: '#334155',
    marginBottom: 8
  },

  // Competitor Cards
  competitorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 15,
  },
  competitorCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  competitorName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 2
  },
  competitorDesc: {
    fontSize: 8,
    color: '#64748b',
    lineHeight: 1.4
  },

  // SWOT Grid
  swotContainer: {
    marginBottom: 15,
  },
  swotCompanyTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
    marginTop: 10
  },
  swotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  swotBox: {
    width: '48%',
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    marginBottom: 8,
  },
  // SWOT Color Coding
  swotStrengths: { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' },
  swotWeaknesses: { backgroundColor: '#fef2f2', borderColor: '#fecaca' },
  swotOpportunities: { backgroundColor: '#eff6ff', borderColor: '#bfdbfe' },
  swotThreats: { backgroundColor: '#fffbeb', borderColor: '#fde68a' },

  swotTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  swotTextGreen: { color: '#166534' },
  swotTextRed: { color: '#991b1b' },
  swotTextBlue: { color: '#1e40af' },
  swotTextYellow: { color: '#92400e' },

  swotItem: {
    fontSize: 8,
    color: '#334155',
    marginBottom: 2,
    lineHeight: 1.3
  },

  // Footer
  footer: { 
    position: 'absolute', 
    bottom: 30, 
    left: 40, 
    right: 40, 
    textAlign: 'center', 
    fontSize: 8, 
    color: '#94a3b8' 
  }
});

export default function ReportPDF({ report, competitors, events }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>{escapeText(report.title)}</Text>
          <Text style={styles.subtitle}>
            Generated Intelligence Report  |  Confidence Score: {report.confidence_score || 0}/100
          </Text>
        </View>

        {/* Executive Summary */}
        <Text style={styles.sectionTitle}>Executive Summary</Text>
        <View style={styles.summaryCard}>
          <Text style={styles.paragraph}>
            {escapeText(report.executive_summary) || "No summary available."}
          </Text>
        </View>

        {/* Competitive Landscape */}
        {competitors && competitors.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Competitive Landscape</Text>
            <View style={styles.competitorGrid}>
              {competitors.map((c, i) => (
                <View key={i} style={styles.competitorCard}>
                  <Text style={styles.competitorName}>{escapeText(c.name)}</Text>
                  {c.description && (
                    <Text style={styles.competitorDesc}>{escapeText(c.description)}</Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* SWOT Analysis */}
        {report.swot_analysis && Object.keys(report.swot_analysis).length > 0 && (
          <View style={styles.swotContainer}>
            <Text style={styles.sectionTitle}>SWOT Analysis</Text>
            
            {Object.entries(report.swot_analysis).map(([company, data], i) => (
              <View key={i}>
                <Text style={styles.swotCompanyTitle}>{escapeText(company)}</Text>
                <View style={styles.swotGrid}>
                  
                  {/* Strengths */}
                  <View style={[styles.swotBox, styles.swotStrengths]}>
                    <Text style={[styles.swotTitle, styles.swotTextGreen]}>Strengths</Text>
                    {(data.strengths || []).map((item, idx) => (
                      <Text key={idx} style={styles.swotItem}>• {escapeText(item)}</Text>
                    ))}
                  </View>

                  {/* Weaknesses */}
                  <View style={[styles.swotBox, styles.swotWeaknesses]}>
                    <Text style={[styles.swotTitle, styles.swotTextRed]}>Weaknesses</Text>
                    {(data.weaknesses || []).map((item, idx) => (
                      <Text key={idx} style={styles.swotItem}>• {escapeText(item)}</Text>
                    ))}
                  </View>

                  {/* Opportunities */}
                  <View style={[styles.swotBox, styles.swotOpportunities]}>
                    <Text style={[styles.swotTitle, styles.swotTextBlue]}>Opportunities</Text>
                    {(data.opportunities || []).map((item, idx) => (
                      <Text key={idx} style={styles.swotItem}>• {escapeText(item)}</Text>
                    ))}
                  </View>

                  {/* Threats */}
                  <View style={[styles.swotBox, styles.swotThreats]}>
                    <Text style={[styles.swotTitle, styles.swotTextYellow]}>Threats</Text>
                    {(data.threats || []).map((item, idx) => (
                      <Text key={idx} style={styles.swotItem}>• {escapeText(item)}</Text>
                    ))}
                  </View>
                  
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Footer with Page Numbers */}
        <Text style={styles.footer} render={({ pageNumber, totalPages }) => (
          `Page ${pageNumber} of ${totalPages}  |  Autonomous AI Market Research Agent`
        )} fixed />
        
      </Page>
    </Document>
  );
}