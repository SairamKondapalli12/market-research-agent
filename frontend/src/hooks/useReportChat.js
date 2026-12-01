import { useCallback, useEffect, useState } from "react";
import { chatService } from "@/services/chatService";

export function useReportChat(reportId) {
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [asking, setAsking] = useState(false);

  const load = useCallback(async () => {
    if (!reportId) return;
    setLoading(true);
    try {
      const conv = await chatService.getConversation(reportId);
      setConversation(conv);
      setMessages(conv.messages || []);
    } catch {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, [reportId]);

  useEffect(() => {
    load();
  }, [load]);

  const ask = useCallback(
    async (question) => {
      if (!question.trim() || !reportId) return;
      setAsking(true);
      const tempUserMsg = {
        id: `temp-${Date.now()}`,
        role: "user",
        content: question,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, tempUserMsg]);
      try {
        const res = await chatService.ask(reportId, question);
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: res.answer,
            sources: res.sources,
            created_at: new Date().toISOString(),
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            content: "Sorry, I couldn't process that question. Please try again.",
            created_at: new Date().toISOString(),
          },
        ]);
      } finally {
        setAsking(false);
      }
    },
    [reportId]
  );

  return { conversation, messages, loading, asking, ask, reload: load };
}