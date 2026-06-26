import { useState } from "react";
import { Highlighter, Paintbrush } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  HIGHLIGHT_COLOR_PALETTE,
  TEXT_COLOR_PALETTE,
} from "@/constants/editorColors";

type ColorSwatchGridProps = {
  colors: readonly string[];
  columns?: number;
  onSelect: (color: string) => void;
};

function ColorSwatchGrid({ colors, columns = 10, onSelect }: ColorSwatchGridProps) {
  return (
    <div
      className="grid gap-[3px]"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          title={color}
          className="h-[18px] w-[18px] rounded-[2px] border border-black/10 transition-transform hover:scale-110 hover:ring-2 hover:ring-[#1a73e8] hover:ring-offset-1"
          style={{ backgroundColor: color }}
          onClick={() => onSelect(color)}
        />
      ))}
    </div>
  );
}

function TextColorIcon({ letter = "T", barColor = "#c5221f" }: { letter?: "T" | "A"; barColor?: string }) {
  return (
    <span className="relative flex flex-col items-center leading-none">
      <span className="text-[15px] font-semibold text-[#444746]">{letter}</span>
      <span className="mt-0.5 h-[3px] w-[14px] rounded-sm" style={{ backgroundColor: barColor }} />
    </span>
  );
}

type TextColorPickerProps = {
  letter?: "T" | "A";
  onSelect: (color: string) => void;
  className?: string;
};

export function TextColorPicker({ letter = "T", onSelect, className }: TextColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [barColor, setBarColor] = useState("#c5221f");

  const handleSelect = (color: string) => {
    setBarColor(color);
    onSelect(color);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          title="Text color"
          onMouseDown={(e) => e.preventDefault()}
          className={cn(
            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#444746] transition-colors hover:bg-[#e8eaed]",
            className
          )}
        >
          <TextColorIcon letter={letter} barColor={barColor} />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-3" sideOffset={6}>
        <p className="mb-2 text-xs font-medium text-[#202124]">Text</p>
        <ColorSwatchGrid colors={TEXT_COLOR_PALETTE} onSelect={handleSelect} />
        <div className="mt-3 flex items-center gap-2 border-t border-[#e8eaed] pt-3">
          <span className="text-xs text-[#5f6368]">Custom</span>
          <input
            type="color"
            defaultValue="#000000"
            className="h-7 w-7 cursor-pointer rounded border border-[#dadce0] bg-white p-0.5"
            onChange={(e) => handleSelect(e.target.value)}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

type HighlightColorPickerProps = {
  variant?: "highlighter" | "paintbrush";
  onSelect: (color: string) => void;
  className?: string;
};

export function HighlightColorPicker({
  variant = "highlighter",
  onSelect,
  className,
}: HighlightColorPickerProps) {
  const [open, setOpen] = useState(false);
  const Icon = variant === "paintbrush" ? Paintbrush : Highlighter;

  const handleSelect = (color: string) => {
    onSelect(color);
    setOpen(false);
  };

  const handleNone = () => {
    onSelect("transparent");
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          title="Highlight color"
          onMouseDown={(e) => e.preventDefault()}
          className={cn(
            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#444746] transition-colors hover:bg-[#e8eaed]",
            className
          )}
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-3" sideOffset={6}>
        <p className="mb-2 text-xs font-medium text-[#202124]">Highlight</p>
        <button
          type="button"
          onClick={handleNone}
          className="mb-2 flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs text-[#202124] hover:bg-[#f1f3f4]"
        >
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[2px] border border-[#dadce0] bg-white text-[10px] text-[#5f6368]">
            ✕
          </span>
          None
        </button>
        <ColorSwatchGrid colors={HIGHLIGHT_COLOR_PALETTE} columns={8} onSelect={handleSelect} />
        <div className="mt-3 flex items-center gap-2 border-t border-[#e8eaed] pt-3">
          <span className="text-xs text-[#5f6368]">Custom</span>
          <input
            type="color"
            defaultValue="#ffff00"
            className="h-7 w-7 cursor-pointer rounded border border-[#dadce0] bg-white p-0.5"
            onChange={(e) => handleSelect(e.target.value)}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
