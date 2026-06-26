import { useState, useEffect } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronsUpDown, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

interface BibleVerse {
  book: string;
  chapter: number;
  verse: string;
  text: string;
}

interface Topic {
  id: string;
  topic_name: string;
  description: string;
  bible_verses: any;
}

export function BibleTopicFilter() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = async () => {
    try {
      const { data, error } = await supabase
        .from("devotional_topics")
        .select("*")
        .order("topic_name");

      if (error) throw error;
      setTopics(data || []);
    } catch (error) {
      console.error("Error loading topics:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h2 className="text-3xl font-bold">Filter by Topic</h2>
        <p className="text-muted-foreground">
          Explore devotionals organized by biblical themes with comprehensive scripture references
        </p>
        
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full md:w-[400px] justify-between"
            >
              {selectedTopic ? selectedTopic.topic_name : "Search topics..."}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[400px] p-0">
            <Command>
              <CommandInput placeholder="Search topics..." />
              <CommandList>
                <CommandEmpty>No topic found.</CommandEmpty>
                <CommandGroup>
                  {topics.map((topic) => (
                    <CommandItem
                      key={topic.id}
                      value={topic.topic_name}
                      onSelect={() => {
                        setSelectedTopic(topic);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selectedTopic?.id === topic.id ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <div className="flex flex-col">
                        <span className="font-medium">{topic.topic_name}</span>
                        <span className="text-xs text-muted-foreground">{topic.description}</span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      {selectedTopic && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {selectedTopic.topic_name}
            </CardTitle>
            <CardDescription>{selectedTopic.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Scripture Passages:</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {(Array.isArray(selectedTopic.bible_verses) ? selectedTopic.bible_verses : []).map((verse: BibleVerse, idx: number) => (
                  <Card key={idx} className="border-l-4 border-l-primary">
                    <CardContent className="pt-4">
                      <Badge variant="secondary" className="mb-2">
                        {verse.book} {verse.chapter}:{verse.verse}
                      </Badge>
                      <p className="text-sm italic">&ldquo;{verse.text}&rdquo;</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!selectedTopic && !loading && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Select a topic above to explore comprehensive Bible verses and passages
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
