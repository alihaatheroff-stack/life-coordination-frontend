import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { profileApi, readProfileExtras } from '@/lib/api';

const STATIC_INTERESTS = [
  { id: 'faith', category: 'Spiritual', name: 'Faith & Prayer' },
  { id: 'bible', category: 'Spiritual', name: 'Bible Study' },
  { id: 'worship', category: 'Spiritual', name: 'Worship' },
  { id: 'career', category: 'Career', name: 'Career Growth' },
  { id: 'business', category: 'Career', name: 'Entrepreneurship' },
  { id: 'leadership', category: 'Career', name: 'Leadership' },
  { id: 'health', category: 'Health', name: 'Physical Health' },
  { id: 'mental', category: 'Health', name: 'Mental Wellness' },
  { id: 'family', category: 'Relationships', name: 'Family' },
  { id: 'marriage', category: 'Relationships', name: 'Marriage' },
  { id: 'community', category: 'Relationships', name: 'Community' },
  { id: 'finance', category: 'Financial', name: 'Financial Stewardship' },
];

export default function InterestsSetup() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const load = async () => {
      if (!isAuthenticated) {
        navigate('/auth');
        return;
      }
      try {
        const { data } = await profileApi.get();
        const demo = readProfileExtras(data, "demographics");
        const interests = (demo.interests ?? []) as string[];
        if (interests.length) setSelectedInterests(interests);
      } catch {
        /* use defaults */
      }
    };
    void load();
  }, [isAuthenticated, navigate]);

  const handleToggleInterest = (interestId: string) => {
    setSelectedInterests(prev =>
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleSave = async () => {
    setLoading(true);
    if (!isAuthenticated) return;

    try {
      await profileApi.update({
        demographics: { extra: { interests: selectedInterests } },
      });
      toast({
        title: "Interests Saved",
        description: "Your interests have been updated",
      });
      navigate('/dashboard');
    } catch {
      toast({
        title: "Error",
        description: "Failed to save interests",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const interestsByCategory = STATIC_INTERESTS.reduce((acc, interest) => {
    if (!acc[interest.category]) {
      acc[interest.category] = [];
    }
    acc[interest.category].push(interest);
    return acc;
  }, {} as Record<string, typeof STATIC_INTERESTS>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">Select Your Interests</h1>
            <p className="text-muted-foreground">
              Choose topics you'd like to discuss. This helps match you with like-minded people.
            </p>
          </div>

          <div className="bg-card rounded-lg p-6 space-y-6">
            {Object.entries(interestsByCategory).map(([category, categoryInterests]) => (
              <div key={category}>
                <h3 className="font-semibold text-lg mb-3">{category}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {categoryInterests.map(interest => (
                    <div key={interest.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={interest.id}
                        checked={selectedInterests.includes(interest.id)}
                        onCheckedChange={() => handleToggleInterest(interest.id)}
                      />
                      <Label
                        htmlFor={interest.id}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {interest.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between">
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard')}
            >
              Skip for Now
            </Button>
            <Button
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save & Continue'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
