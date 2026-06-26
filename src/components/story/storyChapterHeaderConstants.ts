export const MENU_ITEMS = ["File", "Edit", "View", "Insert", "Format", "Tools", "Extensions", "Help"] as const;

export const FONT_OPTIONS = [
  "Times New Roman",
  "Arial",
  "Calibri",
  "Georgia",
  "Roboto",
  "Courier New",
  "Verdana",
] as const;

export const ZOOM_OPTIONS = ["50", "75", "90", "100", "125", "150", "200"] as const;

export const STYLE_PRESETS = [
  { value: "normal", label: "Normal text", previewClass: "text-sm font-normal text-foreground" },
  { value: "title", label: "Title", previewClass: "text-[22px] font-normal leading-tight text-foreground" },
  { value: "subtitle", label: "Subtitle", previewClass: "text-sm font-normal text-muted-foreground" },
  { value: "h1", label: "Heading 1", previewClass: "text-lg font-semibold text-foreground" },
  { value: "h2", label: "Heading 2", previewClass: "text-base font-semibold text-foreground" },
  { value: "h3", label: "Heading 3", previewClass: "text-sm font-semibold text-foreground" },
] as const;

export function styleLabel(value: string) {
  return STYLE_PRESETS.find((s) => s.value === value)?.label ?? "Normal text";
}

export const TOOLBAR_SELECT_TRIGGER =
  "h-8 gap-1 rounded-sm border-0 bg-transparent px-2 text-xs font-normal text-[#202124] shadow-none hover:bg-[#e8eaed] focus:ring-0 focus:ring-offset-0";

export const TOOLBAR_DROPDOWN_CONTENT =
  "z-[100] min-w-[11rem] rounded-lg border border-[#dadce0] bg-white p-1.5 text-[#202124] shadow-md";

export const TOOLBAR_DROPDOWN_ITEM =
  "flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-[#202124] transition-colors hover:bg-[#f1f3f4] focus-visible:outline-none focus-visible:bg-[#f1f3f4]";
