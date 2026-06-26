// Bible API service for fetching verses from multiple translations
export type BibleTranslation = 'KJV' | 'WEB' | 'ASV' | 'BBE' | 'DRA' | 'YLT';

export const TRANSLATION_NAMES = {
  'KJV': 'King James Version',
  'WEB': 'World English Bible',
  'ASV': 'American Standard Version',
  'BBE': 'Bible in Basic English',
  'DRA': 'Douay-Rheims American',
  'YLT': 'Young\'s Literal Translation',
};

interface BibleVerseResponse {
  text: string;
  reference: string;
  translation: string;
}

// Fetch a single verse from the Bolls Life API
export const fetchBibleVerse = async (
  book: string,
  chapter: number,
  verse: number,
  translation: BibleTranslation = 'KJV'
): Promise<BibleVerseResponse> => {
  try {
    // Format book name for API (remove spaces and numbers)
    const formattedBook = book.replace(/\s+/g, '');
    
    const response = await fetch(
      `https://bolls.life/get-text/${translation}/${formattedBook}/${chapter}/${verse}/`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch verse');
    }

    const data = await response.json();
    
    return {
      text: data.text || 'Verse not found',
      reference: `${book} ${chapter}:${verse}`,
      translation: translation,
    };
  } catch (error) {
    console.error('Error fetching Bible verse:', error);
    throw error;
  }
};

// Fetch multiple verses for comparison
export const fetchMultipleTranslations = async (
  book: string,
  chapter: number,
  verse: number,
  translations: BibleTranslation[]
): Promise<BibleVerseResponse[]> => {
  const promises = translations.map(translation =>
    fetchBibleVerse(book, chapter, verse, translation)
  );
  
  return Promise.all(promises);
};

// Parse verse reference (e.g., "John 3:16") into components
export const parseVerseReference = (reference: string): {
  book: string;
  chapter: number;
  verse: number;
} | null => {
  const pattern = /^(\d?\s?[A-Za-z\s]+)\s+(\d+):(\d+)$/;
  const match = reference.trim().match(pattern);
  
  if (!match) return null;
  
  return {
    book: match[1].trim(),
    chapter: parseInt(match[2]),
    verse: parseInt(match[3]),
  };
};
