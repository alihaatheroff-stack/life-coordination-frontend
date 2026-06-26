import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface ContentBankItem {
  content_id: string;
  source: string;
  normalized_text: string;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface GlobalRule {
  id: string;
  rule_name: string;
  rule_content: string;
  is_active: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
}

export interface PlatformRule {
  id: string;
  platform_name: string;
  rule_name: string;
  rule_content: string;
  is_active: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
}

export function useContentBank() {
  const [data, setData] = useState<ContentBankItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchContentBank = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: contentData, error: fetchError } = await supabase
        .from('content_bank')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setData((contentData as ContentBankItem[]) || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: 'Error fetching content bank',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContentBank();
  }, []);

  return { data, loading, error, refetch: fetchContentBank };
}

export function useGlobalRules() {
  const [data, setData] = useState<GlobalRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchGlobalRules = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: rulesData, error: fetchError } = await supabase
        .from('global_rules')
        .select('*')
        .order('priority', { ascending: false });

      if (fetchError) throw fetchError;
      setData((rulesData as GlobalRule[]) || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: 'Error fetching global rules',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const addRule = async (ruleName: string, ruleContent: string, priority: number = 0) => {
    try {
      const { error: insertError } = await supabase
        .from('global_rules')
        .insert({ rule_name: ruleName, rule_content: ruleContent, priority });

      if (insertError) throw insertError;
      toast({ title: 'Rule added successfully' });
      await fetchGlobalRules();
    } catch (err: any) {
      toast({
        title: 'Error adding rule',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  const updateRule = async (id: string, updates: Partial<GlobalRule>) => {
    try {
      const { error: updateError } = await supabase
        .from('global_rules')
        .update(updates)
        .eq('id', id);

      if (updateError) throw updateError;
      toast({ title: 'Rule updated successfully' });
      await fetchGlobalRules();
    } catch (err: any) {
      toast({
        title: 'Error updating rule',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  const deleteRule = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('global_rules')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      toast({ title: 'Rule deleted successfully' });
      await fetchGlobalRules();
    } catch (err: any) {
      toast({
        title: 'Error deleting rule',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  useEffect(() => {
    fetchGlobalRules();
  }, []);

  return { data, loading, error, refetch: fetchGlobalRules, addRule, updateRule, deleteRule };
}

export function usePlatformRules() {
  const [data, setData] = useState<PlatformRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchPlatformRules = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: rulesData, error: fetchError } = await supabase
        .from('platform_rules')
        .select('*')
        .order('platform_name', { ascending: true });

      if (fetchError) throw fetchError;
      setData((rulesData as PlatformRule[]) || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: 'Error fetching platform rules',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const addRule = async (platformName: string, ruleName: string, ruleContent: string, priority: number = 0) => {
    try {
      const { error: insertError } = await supabase
        .from('platform_rules')
        .insert({ platform_name: platformName, rule_name: ruleName, rule_content: ruleContent, priority });

      if (insertError) throw insertError;
      toast({ title: 'Platform rule added successfully' });
      await fetchPlatformRules();
    } catch (err: any) {
      toast({
        title: 'Error adding platform rule',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  const updateRule = async (id: string, updates: Partial<PlatformRule>) => {
    try {
      const { error: updateError } = await supabase
        .from('platform_rules')
        .update(updates)
        .eq('id', id);

      if (updateError) throw updateError;
      toast({ title: 'Platform rule updated successfully' });
      await fetchPlatformRules();
    } catch (err: any) {
      toast({
        title: 'Error updating platform rule',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  const deleteRule = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('platform_rules')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      toast({ title: 'Platform rule deleted successfully' });
      await fetchPlatformRules();
    } catch (err: any) {
      toast({
        title: 'Error deleting platform rule',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  useEffect(() => {
    fetchPlatformRules();
  }, []);

  return { data, loading, error, refetch: fetchPlatformRules, addRule, updateRule, deleteRule };
}
