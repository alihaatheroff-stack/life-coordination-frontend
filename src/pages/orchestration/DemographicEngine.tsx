import { useState } from 'react';
import { DashboardLayout } from '@/components/orchestration/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, Sparkles, Target, BarChart3, Plus } from 'lucide-react';

interface ContentVariation {
  id: string;
  title: string;
  segment: string;
  similarityScore: number;
  status: 'active' | 'draft' | 'archived';
}

const mockVariations: ContentVariation[] = [
  { id: '1', title: 'Newsletter - Young Adults', segment: '18-35, Tech Industry', similarityScore: 94, status: 'active' },
  { id: '2', title: 'Newsletter - Seniors', segment: '55+, Healthcare', similarityScore: 87, status: 'active' },
  { id: '3', title: 'Welcome Email - Professional', segment: '25-45, Finance', similarityScore: 91, status: 'draft' },
  { id: '4', title: 'Blog Post - Casual', segment: '18-25, Education', similarityScore: 78, status: 'active' },
];

export default function DemographicEngine() {
  const [ageRange, setAgeRange] = useState({ min: '', max: '' });
  const [industry, setIndustry] = useState('');
  const [tone, setTone] = useState('');
  const [variations] = useState<ContentVariation[]>(mockVariations);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'draft': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'archived': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400';
    if (score >= 80) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Demographic Engine</h1>
            <p className="text-muted-foreground">Target content variations by audience segments</p>
          </div>
        </div>

        {/* Audience Segments Section */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <CardTitle>Audience Segments</CardTitle>
            </div>
            <CardDescription>Define demographic parameters for content targeting</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              {/* Age Range */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Age Range</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={ageRange.min}
                    onChange={(e) => setAgeRange(prev => ({ ...prev, min: e.target.value }))}
                    className="bg-background/50 border-border/50"
                  />
                  <span className="text-muted-foreground">—</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={ageRange.max}
                    onChange={(e) => setAgeRange(prev => ({ ...prev, max: e.target.value }))}
                    className="bg-background/50 border-border/50"
                  />
                </div>
              </div>

              {/* Industry */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Industry</Label>
                <Select value={industry} onValueChange={setIndustry}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="ministry">Ministry</SelectItem>
                    <SelectItem value="nonprofit">Non-Profit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tone */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Tone</Label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="inspirational">Inspirational</SelectItem>
                    <SelectItem value="educational">Educational</SelectItem>
                    <SelectItem value="pastoral">Pastoral</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button className="bg-primary hover:bg-primary/90">
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Variation
              </Button>
              <Button variant="outline" className="border-border/50">
                <Plus className="h-4 w-4 mr-2" />
                Save Segment
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Active Variations Section */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <CardTitle>Active Variations</CardTitle>
              </div>
              <Badge variant="outline" className="border-primary/30 text-primary">
                {variations.filter(v => v.status === 'active').length} Active
              </Badge>
            </div>
            <CardDescription>Content versions optimized for different audience segments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {variations.map((variation) => (
                <div
                  key={variation.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/30 hover:border-border/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{variation.title}</h4>
                      <p className="text-sm text-muted-foreground">{variation.segment}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* Similarity Score Badge */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Similarity</span>
                      <Badge 
                        variant="outline" 
                        className={`font-mono ${getScoreColor(variation.similarityScore)} border-current/30`}
                      >
                        {variation.similarityScore}%
                      </Badge>
                    </div>
                    {/* Status Badge */}
                    <Badge 
                      variant="outline" 
                      className={`capitalize ${getStatusColor(variation.status)}`}
                    >
                      {variation.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
