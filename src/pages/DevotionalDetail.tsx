import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, BookOpen, Calendar, MapPin, Tag } from "lucide-react";
import { useDevotionalDetail } from "@/hooks/useDevotionalDetail";

const DevotionalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { devotional, loading, notes, setNotes, saveNotes } = useDevotionalDetail(id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading devotional...</p>
      </div>
    );
  }

  if (!devotional) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/step-devotionals")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Devotionals
        </Button>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(devotional.date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                  {devotional.topic}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="bg-accent/10 text-accent px-2 py-1 rounded text-xs">
                  {devotional.state}
                </span>
              </div>
              <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs capitalize">
                {devotional.type}
              </span>
            </div>
            <CardTitle className="text-3xl mb-4">{devotional.title}</CardTitle>
            <div className="flex items-center gap-2 text-lg font-semibold text-primary bg-primary/5 p-4 rounded-lg">
              <BookOpen className="w-5 h-5" />
              {devotional.bible_verse}
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none">
              <p className="whitespace-pre-wrap leading-relaxed">{devotional.message}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Personal Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Write your reflections on this devotional..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={6}
            />
            <Button onClick={saveNotes}>Save Notes</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DevotionalDetail;
