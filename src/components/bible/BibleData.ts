// Complete Bible structure with all books, chapters, and verses
export interface BibleBook {
  name: string;
  chapters: number;
  testament: 'Old' | 'New';
}

export const BIBLE_BOOKS: BibleBook[] = [
  // Old Testament
  { name: "Genesis", chapters: 50, testament: 'Old' },
  { name: "Exodus", chapters: 40, testament: 'Old' },
  { name: "Leviticus", chapters: 27, testament: 'Old' },
  { name: "Numbers", chapters: 36, testament: 'Old' },
  { name: "Deuteronomy", chapters: 34, testament: 'Old' },
  { name: "Joshua", chapters: 24, testament: 'Old' },
  { name: "Judges", chapters: 21, testament: 'Old' },
  { name: "Ruth", chapters: 4, testament: 'Old' },
  { name: "1 Samuel", chapters: 31, testament: 'Old' },
  { name: "2 Samuel", chapters: 24, testament: 'Old' },
  { name: "1 Kings", chapters: 22, testament: 'Old' },
  { name: "2 Kings", chapters: 25, testament: 'Old' },
  { name: "1 Chronicles", chapters: 29, testament: 'Old' },
  { name: "2 Chronicles", chapters: 36, testament: 'Old' },
  { name: "Ezra", chapters: 10, testament: 'Old' },
  { name: "Nehemiah", chapters: 13, testament: 'Old' },
  { name: "Esther", chapters: 10, testament: 'Old' },
  { name: "Job", chapters: 42, testament: 'Old' },
  { name: "Psalms", chapters: 150, testament: 'Old' },
  { name: "Proverbs", chapters: 31, testament: 'Old' },
  { name: "Ecclesiastes", chapters: 12, testament: 'Old' },
  { name: "Song of Solomon", chapters: 8, testament: 'Old' },
  { name: "Isaiah", chapters: 66, testament: 'Old' },
  { name: "Jeremiah", chapters: 52, testament: 'Old' },
  { name: "Lamentations", chapters: 5, testament: 'Old' },
  { name: "Ezekiel", chapters: 48, testament: 'Old' },
  { name: "Daniel", chapters: 12, testament: 'Old' },
  { name: "Hosea", chapters: 14, testament: 'Old' },
  { name: "Joel", chapters: 3, testament: 'Old' },
  { name: "Amos", chapters: 9, testament: 'Old' },
  { name: "Obadiah", chapters: 1, testament: 'Old' },
  { name: "Jonah", chapters: 4, testament: 'Old' },
  { name: "Micah", chapters: 7, testament: 'Old' },
  { name: "Nahum", chapters: 3, testament: 'Old' },
  { name: "Habakkuk", chapters: 3, testament: 'Old' },
  { name: "Zephaniah", chapters: 3, testament: 'Old' },
  { name: "Haggai", chapters: 2, testament: 'Old' },
  { name: "Zechariah", chapters: 14, testament: 'Old' },
  { name: "Malachi", chapters: 4, testament: 'Old' },
  
  // New Testament
  { name: "Matthew", chapters: 28, testament: 'New' },
  { name: "Mark", chapters: 16, testament: 'New' },
  { name: "Luke", chapters: 24, testament: 'New' },
  { name: "John", chapters: 21, testament: 'New' },
  { name: "Acts", chapters: 28, testament: 'New' },
  { name: "Romans", chapters: 16, testament: 'New' },
  { name: "1 Corinthians", chapters: 16, testament: 'New' },
  { name: "2 Corinthians", chapters: 13, testament: 'New' },
  { name: "Galatians", chapters: 6, testament: 'New' },
  { name: "Ephesians", chapters: 6, testament: 'New' },
  { name: "Philippians", chapters: 4, testament: 'New' },
  { name: "Colossians", chapters: 4, testament: 'New' },
  { name: "1 Thessalonians", chapters: 5, testament: 'New' },
  { name: "2 Thessalonians", chapters: 3, testament: 'New' },
  { name: "1 Timothy", chapters: 6, testament: 'New' },
  { name: "2 Timothy", chapters: 4, testament: 'New' },
  { name: "Titus", chapters: 3, testament: 'New' },
  { name: "Philemon", chapters: 1, testament: 'New' },
  { name: "Hebrews", chapters: 13, testament: 'New' },
  { name: "James", chapters: 5, testament: 'New' },
  { name: "1 Peter", chapters: 5, testament: 'New' },
  { name: "2 Peter", chapters: 3, testament: 'New' },
  { name: "1 John", chapters: 5, testament: 'New' },
  { name: "2 John", chapters: 1, testament: 'New' },
  { name: "3 John", chapters: 1, testament: 'New' },
  { name: "Jude", chapters: 1, testament: 'New' },
  { name: "Revelation", chapters: 22, testament: 'New' },
];

// Verse counts for each chapter (simplified - common pattern)
export const getVerseCount = (book: string, chapter: number): number => {
  // This is a simplified version. In a production app, you'd have complete data.
  // For now, we'll use approximate verse counts
  const verseCounts: { [key: string]: number[] } = {
    "Genesis": Array(50).fill(0).map((_, i) => i === 0 ? 31 : i === 1 ? 25 : 30),
    "Psalms": Array(150).fill(0).map(() => 20),
    "John": [51, 25, 36, 54, 47, 71, 53, 59, 41, 42, 57, 50, 38, 31, 27, 33, 26, 40, 42, 31, 25],
    "Matthew": [25, 23, 17, 25, 48, 34, 29, 34, 38, 42, 30, 50, 58, 36, 39, 28, 27, 35, 30, 34, 46, 46, 39, 51, 46, 75, 66, 20],
    "Romans": [32, 29, 31, 25, 21, 23, 25, 39, 33, 21, 36, 21, 14, 23, 33, 27],
    "Revelation": [20, 29, 22, 11, 14, 17, 17, 13, 21, 11, 19, 17, 18, 20, 8, 21, 18, 24, 21, 15, 27, 21],
  };
  
  // Default to 25 verses if not specified
  return verseCounts[book]?.[chapter - 1] || 25;
};

export const parseVerseReference = (input: string): { book: string; chapter: number; verse: number } | null => {
  // Parse references like "John 3:16" or "1 John 3:16"
  const pattern = /^(\d?\s?[A-Za-z]+)\s+(\d+):(\d+)$/;
  const match = input.match(pattern);
  
  if (!match) return null;
  
  const bookName = match[1].trim();
  const chapter = parseInt(match[2]);
  const verse = parseInt(match[3]);
  
  // Find the book (case-insensitive)
  const book = BIBLE_BOOKS.find(b => 
    b.name.toLowerCase() === bookName.toLowerCase()
  );
  
  if (!book || chapter < 1 || chapter > book.chapters || verse < 1) {
    return null;
  }
  
  return { book: book.name, chapter, verse };
};
