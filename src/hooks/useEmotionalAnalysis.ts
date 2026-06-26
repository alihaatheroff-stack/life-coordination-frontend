import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useEmotionalAnalysis = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [checkInData, setCheckInData] = useState<{
    shouldShow: boolean;
    eventId?: string;
    suggestedMessage?: string;
    emotion?: string;
    severity?: string;
  }>({ shouldShow: false });

  const analyzeText = useCallback(async (
    text: string,
    contentType: 'message' | 'post' | 'comment',
    contentId?: string
  ) => {
    if (!text || text.trim().length < 10) return; // Skip very short text

    setAnalyzing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase.functions.invoke('analyze-emotional-tone', {
        body: {
          text,
          userId: user.id,
          contentType,
          contentId
        }
      });

      if (error) {
        console.error('Analysis error:', error);
        return;
      }

      // Show check-in modal if intervention needed
      if (data?.shouldSendIntervention && data?.suggestedResponse) {
        setCheckInData({
          shouldShow: true,
          eventId: data.eventId,
          suggestedMessage: data.suggestedResponse,
          emotion: data.emotion,
          severity: data.severity
        });
      }

    } catch (error) {
      console.error('Error analyzing text:', error);
    } finally {
      setAnalyzing(false);
    }
  }, []);

  const closeCheckIn = useCallback(() => {
    setCheckInData({ shouldShow: false });
  }, []);

  return {
    analyzeText,
    analyzing,
    checkInData,
    closeCheckIn
  };
};