import { useState, useMemo } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown, Book, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { BIBLE_BOOKS, getVerseCount, parseVerseReference } from "./BibleData";

interface VerseSelectorProps {
  onVerseSelect: (reference: string) => void;
  selectedVerse?: string;
  darkMode?: boolean;
}

export const VerseSelector = ({ onVerseSelect, selectedVerse = "", darkMode = false }: VerseSelectorProps) => {
  const [openBook, setOpenBook] = useState(false);
  const [openChapter, setOpenChapter] = useState(false);
  const [openVerse, setOpenVerse] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  
  const [selectedBook, setSelectedBook] = useState<string>("");
  const [selectedChapter, setSelectedChapter] = useState<number>(0);
  
  // Parse current selection
  const currentSelection = useMemo(() => {
    if (!selectedVerse) return { book: "", chapter: 0, verse: 0 };
    const match = selectedVerse.match(/^(.+?)\s+(\d+):(\d+)$/);
    if (match) {
      return {
        book: match[1],
        chapter: parseInt(match[2]),
        verse: parseInt(match[3]),
      };
    }
    return { book: "", chapter: 0, verse: 0 };
  }, [selectedVerse]);

  const handleBookSelect = (bookName: string) => {
    setSelectedBook(bookName);
    setSelectedChapter(0);
    setOpenBook(false);
    setOpenChapter(true);
  };

  const handleChapterSelect = (chapter: number) => {
    setSelectedChapter(chapter);
    setOpenChapter(false);
    setOpenVerse(true);
  };

  const handleVerseSelect = (verse: number) => {
    const reference = `${selectedBook} ${selectedChapter}:${verse}`;
    onVerseSelect(reference);
    setOpenVerse(false);
  };

  const handleSearchSubmit = () => {
    if (!searchValue.trim()) return;
    
    const parsed = parseVerseReference(searchValue);
    if (parsed) {
      const reference = `${parsed.book} ${parsed.chapter}:${parsed.verse}`;
      onVerseSelect(reference);
      setSearchValue("");
    }
  };

  const chapters = useMemo(() => {
    if (!selectedBook) return [];
    const book = BIBLE_BOOKS.find(b => b.name === selectedBook);
    return book ? Array.from({ length: book.chapters }, (_, i) => i + 1) : [];
  }, [selectedBook]);

  const verses = useMemo(() => {
    if (!selectedBook || !selectedChapter) return [];
    const verseCount = getVerseCount(selectedBook, selectedChapter);
    return Array.from({ length: verseCount }, (_, i) => i + 1);
  }, [selectedBook, selectedChapter]);

  return (
    <div className="space-y-4">
      {/* Quick Search */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Quick search: John 3:16"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
          className={cn(
            "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            darkMode && "bg-gray-700 text-white border-gray-600"
          )}
        />
        <Button onClick={handleSearchSubmit} variant="secondary">
          Search
        </Button>
      </div>

      {/* Step-by-step Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Step 1: Book Selection */}
        <Popover open={openBook} onOpenChange={setOpenBook}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={openBook}
              className={cn(
                "w-full justify-between",
                darkMode && "bg-gray-700 text-white border-gray-600 hover:bg-gray-600"
              )}
            >
              <div className="flex items-center gap-2">
                <Book className="h-4 w-4" />
                {currentSelection.book || "Select Book"}
              </div>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className={cn("w-[300px] p-0", darkMode && "bg-gray-800 border-gray-700")}>
            <Command className={darkMode ? "bg-gray-800" : ""}>
              <CommandInput placeholder="Search books..." className={darkMode ? "text-white" : ""} />
              <CommandList>
                <CommandEmpty>No book found.</CommandEmpty>
                <CommandGroup heading="Old Testament" className={darkMode ? "text-gray-400" : ""}>
                  {BIBLE_BOOKS.filter(b => b.testament === 'Old').map((book) => (
                    <CommandItem
                      key={book.name}
                      value={book.name}
                      onSelect={handleBookSelect}
                      className={darkMode ? "text-white hover:bg-gray-700" : ""}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          currentSelection.book === book.name ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {book.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
                <CommandGroup heading="New Testament" className={darkMode ? "text-gray-400" : ""}>
                  {BIBLE_BOOKS.filter(b => b.testament === 'New').map((book) => (
                    <CommandItem
                      key={book.name}
                      value={book.name}
                      onSelect={handleBookSelect}
                      className={darkMode ? "text-white hover:bg-gray-700" : ""}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          currentSelection.book === book.name ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {book.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Step 2: Chapter Selection */}
        <Popover open={openChapter} onOpenChange={setOpenChapter}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={openChapter}
              disabled={!selectedBook}
              className={cn(
                "w-full justify-between",
                darkMode && "bg-gray-700 text-white border-gray-600 hover:bg-gray-600"
              )}
            >
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4" />
                {currentSelection.chapter ? `Chapter ${currentSelection.chapter}` : "Select Chapter"}
              </div>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className={cn("w-[250px] p-0", darkMode && "bg-gray-800 border-gray-700")}>
            <Command className={darkMode ? "bg-gray-800" : ""}>
              <CommandInput placeholder="Search chapters..." className={darkMode ? "text-white" : ""} />
              <CommandList>
                <CommandEmpty>No chapter found.</CommandEmpty>
                <CommandGroup className={darkMode ? "text-gray-400" : ""}>
                  {chapters.map((chapter) => (
                    <CommandItem
                      key={chapter}
                      value={chapter.toString()}
                      onSelect={() => handleChapterSelect(chapter)}
                      className={darkMode ? "text-white hover:bg-gray-700" : ""}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          currentSelection.chapter === chapter ? "opacity-100" : "opacity-0"
                        )}
                      />
                      Chapter {chapter}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Step 3: Verse Selection */}
        <Popover open={openVerse} onOpenChange={setOpenVerse}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={openVerse}
              disabled={!selectedChapter}
              className={cn(
                "w-full justify-between",
                darkMode && "bg-gray-700 text-white border-gray-600 hover:bg-gray-600"
              )}
            >
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4" />
                {currentSelection.verse ? `Verse ${currentSelection.verse}` : "Select Verse"}
              </div>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className={cn("w-[250px] p-0", darkMode && "bg-gray-800 border-gray-700")}>
            <Command className={darkMode ? "bg-gray-800" : ""}>
              <CommandInput placeholder="Search verses..." className={darkMode ? "text-white" : ""} />
              <CommandList>
                <CommandEmpty>No verse found.</CommandEmpty>
                <CommandGroup className={darkMode ? "text-gray-400" : ""}>
                  {verses.map((verse) => (
                    <CommandItem
                      key={verse}
                      value={verse.toString()}
                      onSelect={() => handleVerseSelect(verse)}
                      className={darkMode ? "text-white hover:bg-gray-700" : ""}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          currentSelection.verse === verse ? "opacity-100" : "opacity-0"
                        )}
                      />
                      Verse {verse}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
