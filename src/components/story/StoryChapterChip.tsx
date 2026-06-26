import { useEffect, useRef, useState } from "react";
import { BookOpen, Plus } from "lucide-react";

const CHIP_BG = "#EBEBFA";
const CHIP_BORDER = "#D6D6F0";
const CHIP_ACCENT = "#4A4A8F";

type StoryChapterChipProps = {
  title: string;
  onTitleChange: (title: string) => void | Promise<void>;
  onAddChapter: (title: string) => void | Promise<void>;
};

export function StoryChapterChip({ title, onTitleChange, onAddChapter }: StoryChapterChipProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);
  const skipBlurRef = useRef(false);

  useEffect(() => {
    if (!isEditing && !isAdding) {
      setDraftTitle(title);
    }
  }, [title, isEditing, isAdding]);

  const startEditing = () => {
    setDraftTitle(title);
    setIsEditing(true);
  };

  const startAdding = () => {
    const match = title.match(/chapter\s*(\d+)/i);
    const nextNum = match ? Number(match[1]) + 1 : 2;
    setDraftTitle(`Chapter ${nextNum}`);
    setIsAdding(true);
  };

  useEffect(() => {
    if (!isEditing && !isAdding) return;
    inputRef.current?.focus();
    inputRef.current?.select();
  }, [isEditing, isAdding]);

  const confirmEdit = async () => {
    const trimmed = draftTitle.trim();
    setIsEditing(false);
    if (!trimmed || trimmed === title) return;
    await onTitleChange(trimmed);
  };

  const confirmAdd = async () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setIsAdding(false);
      return;
    }
    setIsAdding(false);
    await onAddChapter(trimmed);
  };

  const cancel = () => {
    skipBlurRef.current = true;
    setIsEditing(false);
    setIsAdding(false);
    setDraftTitle(title);
    requestAnimationFrame(() => {
      skipBlurRef.current = false;
    });
  };

  const handleBlur = () => {
    if (skipBlurRef.current) return;
    if (isAdding) {
      void confirmAdd();
    } else if (isEditing) {
      void confirmEdit();
    }
  };

  const textClassName = "text-xs font-medium leading-none";

  return (
    <div
      className="flex items-center gap-2.5 rounded-full px-3 py-1.5"
      style={{ backgroundColor: CHIP_BG, border: `1px solid ${CHIP_BORDER}` }}
    >
      <BookOpen
        className="h-4 w-4 shrink-0"
        strokeWidth={1.75}
        style={{ color: CHIP_ACCENT }}
      />

      {isEditing || isAdding ? (
        <input
          ref={inputRef}
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void (isAdding ? confirmAdd() : confirmEdit());
            }
            if (e.key === "Escape") {
              e.preventDefault();
              cancel();
            }
          }}
          onBlur={handleBlur}
          className={`${textClassName} min-w-[72px] max-w-[160px] border-0 border-b bg-transparent px-0 py-0 outline-none ring-0`}
          style={{ color: CHIP_ACCENT, borderBottomColor: CHIP_ACCENT }}
          aria-label={isAdding ? "Name your new chapter" : "Edit chapter name"}
        />
      ) : (
        <button
          type="button"
          onClick={startEditing}
          className={`${textClassName} max-w-[160px] truncate bg-transparent transition-opacity hover:opacity-75`}
          style={{ color: CHIP_ACCENT }}
          title="Click to rename chapter"
        >
          {title}
        </button>
      )}

      <button
        type="button"
        onClick={startAdding}
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center transition-opacity hover:opacity-75"
        style={{ color: CHIP_ACCENT }}
        aria-label="Add chapter"
      >
        <Plus className="h-4 w-4" strokeWidth={2.25} />
      </button>
    </div>
  );
}
