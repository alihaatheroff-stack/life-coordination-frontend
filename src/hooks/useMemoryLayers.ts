import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface MemoryLayer {
  id: string;
  layer_name: string;
  layer_type: 'global' | 'platform' | 'session';
  description: string | null;
  rules: string[];
  priority: number;
  is_active: boolean;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface ContentBankItem {
  content_id: string;
  source: string;
  normalized_text: string;
  version: number;
  status: 'raw' | 'normalized' | 'archived';
  created_at: string;
  updated_at: string;
}

export function useMemoryLayers(layerType?: 'global' | 'platform' | 'session') {
  const [data, setData] = useState<MemoryLayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchLayers = async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase
        .from('memory_layers')
        .select('*')
        .order('priority', { ascending: false });

      if (layerType) {
        query = query.eq('layer_type', layerType);
      }

      const { data: layersData, error: fetchError } = await query;

      if (fetchError) throw fetchError;
      setData((layersData as MemoryLayer[]) || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: 'Error fetching memory layers',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const addLayer = async (layer: {
    layer_name: string;
    layer_type: string;
    description?: string;
    rules?: string[];
    priority?: number;
    is_active?: boolean;
    metadata?: Record<string, unknown>;
  }) => {
    try {
      const { error: insertError } = await supabase
        .from('memory_layers')
        .insert([{
          layer_name: layer.layer_name,
          layer_type: layer.layer_type,
          description: layer.description || null,
          rules: layer.rules || [],
          priority: layer.priority || 0,
          is_active: layer.is_active ?? true,
          metadata: layer.metadata || {},
        }] as any);

      if (insertError) throw insertError;
      toast({ title: 'Layer added successfully' });
      await fetchLayers();
    } catch (err: any) {
      toast({
        title: 'Error adding layer',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  const updateLayer = async (id: string, updates: {
    layer_name?: string;
    layer_type?: string;
    description?: string | null;
    rules?: string[];
    priority?: number;
    is_active?: boolean;
    metadata?: Record<string, unknown>;
  }) => {
    try {
      const { error: updateError } = await supabase
        .from('memory_layers')
        .update(updates as any)
        .eq('id', id);

      if (updateError) throw updateError;
      toast({ title: 'Layer updated successfully' });
      await fetchLayers();
    } catch (err: any) {
      toast({
        title: 'Error updating layer',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  const deleteLayer = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('memory_layers')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      toast({ title: 'Layer deleted successfully' });
      await fetchLayers();
    } catch (err: any) {
      toast({
        title: 'Error deleting layer',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  useEffect(() => {
    fetchLayers();
  }, [layerType]);

  return { data, loading, error, refetch: fetchLayers, addLayer, updateLayer, deleteLayer };
}

export function useContentBankSearch() {
  const [data, setData] = useState<ContentBankItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const fetchContent = async (query?: string) => {
    setLoading(true);
    setError(null);
    try {
      let dbQuery = supabase
        .from('content_bank')
        .select('*')
        .order('created_at', { ascending: false });

      if (query && query.trim()) {
        dbQuery = dbQuery.or(`normalized_text.ilike.%${query}%,source.ilike.%${query}%`);
      }

      const { data: contentData, error: fetchError } = await dbQuery;

      if (fetchError) throw fetchError;
      setData((contentData as ContentBankItem[]) || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: 'Error fetching content',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (contentId: string, status: 'raw' | 'normalized' | 'archived') => {
    try {
      const { error: updateError } = await supabase
        .from('content_bank')
        .update({ status })
        .eq('content_id', contentId);

      if (updateError) throw updateError;
      toast({ title: 'Status updated successfully' });
      await fetchContent(searchQuery);
    } catch (err: any) {
      toast({
        title: 'Error updating status',
        description: err.message,
        variant: 'destructive',
      });
    }
  };

  useEffect(() => {
    fetchContent(searchQuery);
  }, [searchQuery]);

  return { 
    data, 
    loading, 
    error, 
    searchQuery, 
    setSearchQuery, 
    refetch: () => fetchContent(searchQuery),
    updateStatus 
  };
}
