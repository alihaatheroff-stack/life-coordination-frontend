import { useState } from 'react';
import { DashboardLayout } from '@/components/orchestration/DashboardLayout';
import { useMemoryLayers, MemoryLayer } from '@/hooks/useMemoryLayers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Save, 
  X, 
  Loader2, 
  Globe, 
  Layers,
  GripVertical,
  Sparkles
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

function LayerCard({ 
  layer, 
  onEdit, 
  onDelete, 
  onToggle 
}: { 
  layer: MemoryLayer; 
  onEdit: (layer: MemoryLayer) => void;
  onDelete: (id: string) => void;
  onToggle: (layer: MemoryLayer) => void;
}) {
  return (
    <Card className={`group transition-all hover:border-primary/30 ${!layer.is_active ? 'opacity-60' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-1 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                {layer.layer_name}
                <Badge variant="outline" className="text-xs font-normal">
                  Priority: {layer.priority}
                </Badge>
                {!layer.is_active && (
                  <Badge variant="secondary" className="text-xs">Inactive</Badge>
                )}
              </CardTitle>
              <CardDescription className="mt-1">
                {layer.description || 'No description'}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={layer.is_active}
              onCheckedChange={() => onToggle(layer)}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <Label className="text-xs text-muted-foreground">Rules</Label>
            <div className="flex flex-wrap gap-2 mt-1">
              {layer.rules.map((rule, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs font-normal">
                  {rule}
                </Badge>
              ))}
              {layer.rules.length === 0 && (
                <span className="text-xs text-muted-foreground">No rules defined</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-border/50">
            <Button variant="ghost" size="sm" onClick={() => onEdit(layer)}>
              <Pencil className="h-3 w-3 mr-1" />
              Edit
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                  <Trash2 className="h-3 w-3 mr-1" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Layer</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete "{layer.layer_name}"? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDelete(layer.id)}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function LayerForm({ 
  layer, 
  layerType,
  onSave, 
  onCancel 
}: { 
  layer?: MemoryLayer | null;
  layerType: 'global' | 'platform';
  onSave: (data: any) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    layer_name: layer?.layer_name || '',
    description: layer?.description || '',
    priority: layer?.priority || 0,
    rules: layer?.rules?.join('\n') || '',
    is_active: layer?.is_active ?? true,
  });

  const handleSubmit = () => {
    onSave({
      ...formData,
      layer_type: layerType,
      rules: formData.rules.split('\n').filter(r => r.trim()),
      metadata: {},
    });
  };

  return (
    <Card className="border-primary/50 bg-muted/30">
      <CardHeader>
        <CardTitle className="text-base">
          {layer ? 'Edit Layer' : 'Add New Layer'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Layer Name</Label>
          <Input
            placeholder="e.g., Professional Tone"
            value={formData.layer_name}
            onChange={(e) => setFormData({ ...formData, layer_name: e.target.value })}
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label>Description</Label>
          <Input
            placeholder="Describe this context layer..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label>Rules (one per line)</Label>
          <Textarea
            placeholder="Enter rules, one per line..."
            value={formData.rules}
            onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
            className="bg-background min-h-[100px] font-mono text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Priority</Label>
            <Input
              type="number"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
              className="bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label>Active</Label>
            <div className="pt-2">
              <Switch
                checked={formData.is_active}
                onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
              />
            </div>
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button onClick={handleSubmit} size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save Layer
          </Button>
          <Button variant="outline" size="sm" onClick={onCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MemoryManager() {
  const [activeTab, setActiveTab] = useState<'global' | 'platform'>('global');
  const { data: globalLayers, loading: globalLoading, addLayer: addGlobal, updateLayer: updateGlobal, deleteLayer: deleteGlobal } = useMemoryLayers('global');
  const { data: platformLayers, loading: platformLoading, addLayer: addPlatform, updateLayer: updatePlatform, deleteLayer: deletePlatform } = useMemoryLayers('platform');
  
  const [isAdding, setIsAdding] = useState(false);
  const [editingLayer, setEditingLayer] = useState<MemoryLayer | null>(null);

  const layers = activeTab === 'global' ? globalLayers : platformLayers;
  const loading = activeTab === 'global' ? globalLoading : platformLoading;
  const addLayer = activeTab === 'global' ? addGlobal : addPlatform;
  const updateLayer = activeTab === 'global' ? updateGlobal : updatePlatform;
  const deleteLayer = activeTab === 'global' ? deleteGlobal : deletePlatform;

  const handleSave = async (data: any) => {
    if (editingLayer) {
      await updateLayer(editingLayer.id, data);
      setEditingLayer(null);
    } else {
      await addLayer(data);
      setIsAdding(false);
    }
  };

  const handleToggle = async (layer: MemoryLayer) => {
    await updateLayer(layer.id, { is_active: !layer.is_active });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Memory Manager
            </h2>
            <p className="text-muted-foreground mt-1">
              Manage context layers for the Life Coordination System
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'global' | 'platform')}>
          <div className="flex items-center justify-between">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="global" className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Global Rules
              </TabsTrigger>
              <TabsTrigger value="platform" className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                Platform Rules
              </TabsTrigger>
            </TabsList>
            
            {!isAdding && !editingLayer && (
              <Button onClick={() => setIsAdding(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Layer
              </Button>
            )}
          </div>

          <TabsContent value="global" className="mt-6">
            <div className="space-y-4">
              {(isAdding || editingLayer) && activeTab === 'global' && (
                <LayerForm
                  layer={editingLayer}
                  layerType="global"
                  onSave={handleSave}
                  onCancel={() => {
                    setIsAdding(false);
                    setEditingLayer(null);
                  }}
                />
              )}
              
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : layers.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Globe className="h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground">No global rules defined yet</p>
                    <Button variant="outline" className="mt-4" onClick={() => setIsAdding(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Layer
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {layers.map((layer) => (
                    <LayerCard
                      key={layer.id}
                      layer={layer}
                      onEdit={setEditingLayer}
                      onDelete={deleteLayer}
                      onToggle={handleToggle}
                    />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="platform" className="mt-6">
            <div className="space-y-4">
              {(isAdding || editingLayer) && activeTab === 'platform' && (
                <LayerForm
                  layer={editingLayer}
                  layerType="platform"
                  onSave={handleSave}
                  onCancel={() => {
                    setIsAdding(false);
                    setEditingLayer(null);
                  }}
                />
              )}
              
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : layers.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Layers className="h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-muted-foreground">No platform rules defined yet</p>
                    <Button variant="outline" className="mt-4" onClick={() => setIsAdding(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Layer
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {layers.map((layer) => (
                    <LayerCard
                      key={layer.id}
                      layer={layer}
                      onEdit={setEditingLayer}
                      onDelete={deleteLayer}
                      onToggle={handleToggle}
                    />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
