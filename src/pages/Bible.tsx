import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Save, Trash2, Sun, Moon, Book, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { VerseSelector } from "@/components/bible/VerseSelector";
import { fetchBibleVerse, BibleTranslation, TRANSLATION_NAMES } from "@/services/bibleApi";
import { PageLayout } from "@/components/layout/PageLayout";
import { useBibleNotes } from "@/hooks/useBibleNotes";

type VisualFormat = "standard" | "reading" | "dark" | "comparison";

interface VerseData {
  text: string;
  reference: string;
  translation: string;
}

interface BibleProps {
  embedded?: boolean;
}

const Bible = ({ embedded = false }: BibleProps) => {
  const { toast } = useToast();
  const [selectedVerse, setSelectedVerse] = useState("");
  const [translation, setTranslation] = useState<BibleTranslation>("KJV");
  const [visualFormat, setVisualFormat] = useState<VisualFormat>("standard");
  const [verseData, setVerseData] = useState<VerseData | null>(null);
  const [comparisonVerses, setComparisonVerses] = useState<VerseData[]>([]);
  const [loading, setLoading] = useState(false);

  const {
    currentNote,
    setCurrentNote,
    highlightColor,
    setHighlightColor,
    saveNote,
    removeNote,
  } = useBibleNotes(selectedVerse);

  // Load verse data when selection changes
  useEffect(() => {
    if (!selectedVerse) return;

    const loadVerse = async () => {
      setLoading(true);
      try {
        const parsed = selectedVerse.match(/^(.+?)\s+(\d+):(\d+)$/);
        if (!parsed) return;

        const [, book, chapter, verse] = parsed;
        
        if (visualFormat === "comparison") {
          // Load multiple translations for comparison
          const translations: BibleTranslation[] = ['KJV', 'WEB', 'ASV'];
          const promises = translations.map(trans =>
            fetchBibleVerse(book, parseInt(chapter), parseInt(verse), trans)
          );
          const results = await Promise.all(promises);
          setComparisonVerses(results);
        } else {
          // Load single translation
          const result = await fetchBibleVerse(
            book,
            parseInt(chapter),
            parseInt(verse),
            translation
          );
          setVerseData(result);
        }
      } catch (error) {
        console.error("Error loading verse:", error);
        toast({
          title: "Error",
          description: "Failed to load verse. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadVerse();
  }, [selectedVerse, translation, visualFormat, toast]);

  // Get format classes
  const getFormatClasses = () => {
    switch (visualFormat) {
      case "reading":
        return "text-xl leading-relaxed";
      case "dark":
        return "bg-gray-900 text-white";
      default:
        return "";
    }
  };

  const getHighlightClass = () => {
    const colors = {
      yellow: "bg-yellow-200 dark:bg-yellow-900/30",
      green: "bg-green-200 dark:bg-green-900/30",
      blue: "bg-blue-200 dark:bg-blue-900/30",
      pink: "bg-pink-200 dark:bg-pink-900/30",
    };
    return colors[highlightColor as keyof typeof colors] || colors.yellow;
  };

  const page = (
    <div className={`min-h-screen ${visualFormat === "dark" ? "bg-gray-900" : embedded ? "bg-background" : "bg-gradient-to-b from-background to-secondary"}`}>

      <div className={`${embedded ? "px-4 py-6" : "container mx-auto px-4 py-8"} max-w-6xl`}>
        {!embedded && (
          <>
            <h1 className={`text-3xl font-bold mb-4 ${visualFormat === "dark" ? "text-white" : ""}`}>
              Enhanced Bible Platform
            </h1>
            
            <p className={`mb-8 ${visualFormat === "dark" ? "text-gray-300" : "text-muted-foreground"}`}>
              Read, highlight, and take notes on Scripture. Search or browse through all 66 books of the Bible.
            </p>
          </>
        )}

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Bible Translation Selector */}
          <Card className={visualFormat === "dark" ? "bg-gray-800 border-gray-700" : ""}>
            <CardHeader className="pb-3">
              <CardTitle className={`text-sm ${visualFormat === "dark" ? "text-white" : ""}`}>
                Translation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={translation} onValueChange={(v) => setTranslation(v as BibleTranslation)}>
                <SelectTrigger className={visualFormat === "dark" ? "bg-gray-700 text-white border-gray-600" : ""}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TRANSLATION_NAMES).map(([code, name]) => (
                    <SelectItem key={code} value={code}>
                      {code} - {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Visual Format Selector */}
          <Card className={visualFormat === "dark" ? "bg-gray-800 border-gray-700" : ""}>
            <CardHeader className="pb-3">
              <CardTitle className={`text-sm ${visualFormat === "dark" ? "text-white" : ""}`}>
                Reading Format
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                variant={visualFormat === "standard" ? "default" : "outline"}
                onClick={() => setVisualFormat("standard")}
              >
                <Book className="w-4 h-4 mr-1" />
                Standard
              </Button>
              <Button
                size="sm"
                variant={visualFormat === "reading" ? "default" : "outline"}
                onClick={() => setVisualFormat("reading")}
              >
                <Sun className="w-4 h-4 mr-1" />
                Reading
              </Button>
              <Button
                size="sm"
                variant={visualFormat === "dark" ? "default" : "outline"}
                onClick={() => setVisualFormat("dark")}
              >
                <Moon className="w-4 h-4 mr-1" />
                Dark
              </Button>
              <Button
                size="sm"
                variant={visualFormat === "comparison" ? "default" : "outline"}
                onClick={() => setVisualFormat("comparison")}
              >
                Compare
              </Button>
            </CardContent>
          </Card>

          {/* Highlight Color */}
          <Card className={visualFormat === "dark" ? "bg-gray-800 border-gray-700" : ""}>
            <CardHeader className="pb-3">
              <CardTitle className={`text-sm ${visualFormat === "dark" ? "text-white" : ""}`}>
                Highlight Color
              </CardTitle>
            </CardHeader>
            <CardContent className="flex gap-2">
              {["yellow", "green", "blue", "pink"].map((color) => (
                <button
                  key={color}
                  onClick={() => setHighlightColor(color)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    highlightColor === color ? "border-primary scale-110" : "border-transparent"
                  } transition-transform`}
                  style={{
                    backgroundColor: color === "yellow" ? "#fef08a" : 
                                   color === "green" ? "#bbf7d0" :
                                   color === "blue" ? "#bfdbfe" : "#fbcfe8"
                  }}
                  aria-label={`${color} highlight`}
                />
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Verse Selector */}
          <Card className={visualFormat === "dark" ? "bg-gray-800 border-gray-700" : ""}>
            <CardHeader>
              <CardTitle className={visualFormat === "dark" ? "text-white" : ""}>
                Select a Verse
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <VerseSelector
                onVerseSelect={setSelectedVerse}
                selectedVerse={selectedVerse}
                darkMode={visualFormat === "dark"}
              />

              {loading && (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  <span className={`ml-2 ${visualFormat === "dark" ? "text-gray-300" : ""}`}>
                    Loading verse...
                  </span>
                </div>
              )}

              {!loading && selectedVerse && visualFormat === "comparison" && comparisonVerses.length > 0 && (
                <div className="space-y-4">
                  {comparisonVerses.map((verse, index) => (
                    <div 
                      key={index}
                      className="p-6 rounded-lg bg-secondary border"
                    >
                      <p className="font-semibold mb-2 text-muted-foreground">
                        {verse.translation}
                      </p>
                      <p className="italic mb-2 text-lg">
                        {verse.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {!loading && selectedVerse && visualFormat !== "comparison" && verseData && (
                <div 
                  className={`p-6 rounded-lg ${
                    visualFormat === "dark" ? "bg-gray-700" : "bg-secondary"
                  } ${getFormatClasses()} ${getHighlightClass()}`}
                >
                  <p className={`italic mb-2 ${visualFormat === "reading" ? "text-xl" : "text-lg"} ${
                    visualFormat === "dark" ? "text-white" : ""
                  }`}>
                    {verseData.text}
                  </p>
                  <p className={`text-sm ${visualFormat === "dark" ? "text-gray-400" : "text-muted-foreground"}`}>
                    — {verseData.reference} ({translation})
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notes Section */}
          {selectedVerse && (
            <Card className={visualFormat === "dark" ? "bg-gray-800 border-gray-700" : ""}>
              <CardHeader>
                <CardTitle className={visualFormat === "dark" ? "text-white" : ""}>
                  My Notes for {selectedVerse}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Write your thoughts, reflections, or insights about this verse..."
                  value={currentNote}
                  onChange={(e) => setCurrentNote(e.target.value)}
                  rows={6}
                  className={`${getFormatClasses()} ${
                    visualFormat === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                  }`}
                />
                <div className="flex gap-2">
                  <Button onClick={() => void saveNote()} className="flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Save Note
                  </Button>
                  {currentNote && (
                    <Button onClick={() => void removeNote()} variant="destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );

  if (embedded) return page;

  return <PageLayout showFooter={false}>{page}</PageLayout>;
};

export default Bible;
