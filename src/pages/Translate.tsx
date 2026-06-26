import { Languages, ArrowRightLeft, Volume2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageLayout } from "@/components/layout/PageLayout";

const Translate = () => {
  const languages = [
    "English", "Spanish", "French", "German", "Italian", "Portuguese",
    "Chinese", "Japanese", "Korean", "Arabic", "Russian", "Hindi"
  ];

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Translate
          </h1>
          <p className="text-muted-foreground">
            Break language barriers with instant translation
          </p>
        </div>

        {/* Translation Interface */}
        <Card>
          <CardContent className="p-6">
            {/* Language Selectors */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <Select defaultValue="English">
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang} value={lang}>
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="ghost" size="icon">
                <ArrowRightLeft className="h-4 w-4" />
              </Button>

              <Select defaultValue="Spanish">
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang} value={lang}>
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Translation Areas */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Source Text */}
              <div className="space-y-2">
                <Textarea
                  placeholder="Enter text to translate..."
                  className="min-h-[300px] resize-none"
                />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Volume2 className="h-4 w-4 mr-2" />
                    Listen
                  </Button>
                </div>
              </div>

              {/* Translated Text */}
              <div className="space-y-2">
                <div className="min-h-[300px] p-3 border rounded-md bg-muted/50">
                  <p className="text-muted-foreground">
                    Translation will appear here...
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Volume2 className="h-4 w-4 mr-2" />
                    Listen
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                </div>
              </div>
            </div>

            {/* Translate Button */}
            <Button className="w-full mt-6" size="lg">
              <Languages className="mr-2 h-5 w-5" />
              Translate
            </Button>
          </CardContent>
        </Card>

        {/* Recent Translations */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Recent Translations</h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-3 border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      English → Spanish
                    </span>
                    <span className="text-xs text-muted-foreground">
                      2 hours ago
                    </span>
                  </div>
                  <p className="text-sm">Sample translation text...</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Translate;
