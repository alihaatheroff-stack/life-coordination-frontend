import { useState } from "react";
import { BookOpen, ChevronDown, FilePlus, Minus, Plus } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useStorySections } from "@/components/story/StorySectionsContext";

const TOOLBAR_DROPDOWN_CONTENT =
  "z-[100] min-w-[11rem] rounded-lg border border-[#dadce0] bg-white p-1.5 text-[#202124] shadow-md";

const TOOLBAR_DROPDOWN_ITEM =
  "flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-[#202124] transition-colors hover:bg-[#f1f3f4] focus-visible:outline-none focus-visible:bg-[#f1f3f4]";

const SECTIONS_TRIGGER_CLASS =
  "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-sm border-0 bg-transparent px-2 text-xs font-normal text-[#444746] shadow-none transition-colors hover:bg-[#e8eaed] hover:text-[#444746] focus-visible:outline-none focus-visible:ring-0 data-[state=open]:bg-[#e8eaed] data-[state=open]:text-[#444746]";

function MenuAction({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={TOOLBAR_DROPDOWN_ITEM}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </button>
  );
}

export function StorySectionsDropdown() {
  const [open, setOpen] = useState(false);
  const { addSection, removeSection, addChapter, openPanel } = useStorySections();
  const close = () => setOpen(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" onMouseDown={(e) => e.preventDefault()} className={SECTIONS_TRIGGER_CLASS}>
          <BookOpen className="h-4 w-4 shrink-0 stroke-[1.75]" />
          Sections
          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-60" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className={cn(TOOLBAR_DROPDOWN_CONTENT, "w-auto p-1.5")}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <MenuAction
          icon={Plus}
          label="Add new section"
          onClick={() => {
            close();
            addSection();
          }}
        />
        <MenuAction
          icon={Minus}
          label="Take out section"
          onClick={() => {
            close();
            removeSection();
          }}
        />
        <MenuAction
          icon={FilePlus}
          label="Add new chapter"
          onClick={() => {
            close();
            addChapter();
            openPanel();
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
