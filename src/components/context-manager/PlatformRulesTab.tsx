import { useState } from 'react';
import { usePlatformRules, PlatformRule } from '@/hooks/useContextManager';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Save, X, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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

const PLATFORMS = [
  'System',
  'Sphere',
  'Outdoors',
  'Communications',
  'Treasury',
  'Office',
  'News',
  'Shop',
  'AI Evolution',
  'Learning',
  'Videos',
  'Random Chat',
  'RE Network',
];

export function PlatformRulesTab() {
  const { data: rules, loading, addRule, updateRule, deleteRule } = usePlatformRules();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ 
    platform_name: '', 
    rule_name: '', 
    rule_content: '', 
    priority: 0 
  });

  const handleAdd = async () => {
    if (!formData.platform_name || !formData.rule_name || !formData.rule_content) return;
    await addRule(formData.platform_name, formData.rule_name, formData.rule_content, formData.priority);
    setFormData({ platform_name: '', rule_name: '', rule_content: '', priority: 0 });
    setIsAdding(false);
  };

  const handleUpdate = async (id: string) => {
    await updateRule(id, formData);
    setEditingId(null);
    setFormData({ platform_name: '', rule_name: '', rule_content: '', priority: 0 });
  };

  const startEditing = (rule: PlatformRule) => {
    setEditingId(rule.id);
    setFormData({ 
      platform_name: rule.platform_name, 
      rule_name: rule.rule_name, 
      rule_content: rule.rule_content, 
      priority: rule.priority 
    });
  };

  const toggleActive = async (rule: PlatformRule) => {
    await updateRule(rule.id, { is_active: !rule.is_active });
  };

  // Group rules by platform
  const groupedRules = rules.reduce((acc, rule) => {
    if (!acc[rule.platform_name]) {
      acc[rule.platform_name] = [];
    }
    acc[rule.platform_name].push(rule);
    return acc;
  }, {} as Record<string, PlatformRule[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add New Rule Form */}
      {isAdding ? (
        <Card className="border-primary/50 bg-muted/30">
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select
                value={formData.platform_name}
                onValueChange={(value) => setFormData({ ...formData, platform_name: value })}
              >
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  {PLATFORMS.map((platform) => (
                    <SelectItem key={platform} value={platform}>
                      {platform}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rule_name">Rule Name</Label>
              <Input
                id="rule_name"
                placeholder="e.g., Content Guidelines"
                value={formData.rule_name}
                onChange={(e) => setFormData({ ...formData, rule_name: e.target.value })}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rule_content">Rule Content</Label>
              <Textarea
                id="rule_content"
                placeholder="Define the specific rule for this platform..."
                value={formData.rule_content}
                onChange={(e) => setFormData({ ...formData, rule_content: e.target.value })}
                className="bg-background min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Input
                id="priority"
                type="number"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                className="bg-background w-32"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAdd} size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Rule
              </Button>
              <Button variant="outline" size="sm" onClick={() => setIsAdding(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button onClick={() => setIsAdding(true)} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Add Platform Rule
        </Button>
      )}

      {/* Rules List Grouped by Platform */}
      <div className="space-y-6">
        {Object.keys(groupedRules).length === 0 && !isAdding ? (
          <div className="text-center py-12 text-muted-foreground">
            No platform rules defined yet. Add your first rule to get started.
          </div>
        ) : (
          Object.entries(groupedRules).map(([platform, platformRules]) => (
            <div key={platform} className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                {platform}
              </h3>
              {platformRules.map((rule) => (
                <Card key={rule.id} className={`transition-colors ${!rule.is_active ? 'opacity-60' : ''}`}>
                  <CardContent className="pt-4">
                    {editingId === rule.id ? (
                      <div className="space-y-4">
                        <Select
                          value={formData.platform_name}
                          onValueChange={(value) => setFormData({ ...formData, platform_name: value })}
                        >
                          <SelectTrigger className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {PLATFORMS.map((p) => (
                              <SelectItem key={p} value={p}>{p}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          value={formData.rule_name}
                          onChange={(e) => setFormData({ ...formData, rule_name: e.target.value })}
                          className="bg-background"
                        />
                        <Textarea
                          value={formData.rule_content}
                          onChange={(e) => setFormData({ ...formData, rule_content: e.target.value })}
                          className="bg-background min-h-[100px]"
                        />
                        <Input
                          type="number"
                          value={formData.priority}
                          onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                          className="bg-background w-32"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleUpdate(rule.id)}>
                            <Save className="h-4 w-4 mr-2" />
                            Save
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>
                            <X className="h-4 w-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-foreground">{rule.rule_name}</h4>
                            <Badge variant="secondary" className="text-xs">
                              Priority: {rule.priority}
                            </Badge>
                            {!rule.is_active && (
                              <Badge variant="outline" className="text-xs text-muted-foreground">
                                Inactive
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{rule.rule_content}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={rule.is_active}
                            onCheckedChange={() => toggleActive(rule)}
                          />
                          <Button variant="ghost" size="icon" onClick={() => startEditing(rule)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Rule</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{rule.rule_name}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteRule(rule.id)}>
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
