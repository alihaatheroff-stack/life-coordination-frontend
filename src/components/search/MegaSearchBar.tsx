import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calculator, BookOpen, Building, Layers, Cloud, ChevronDown, FileText, CalendarDays, MessageCircle, Bell } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const searchTypes = [
  { id: "calculator", label: "Calculator", icon: Calculator },
  { id: "encyclopedia", label: "Encyclopedia", icon: BookOpen },
  { id: "business", label: "Business/Company", icon: Building },
  { id: "features", label: "All Features", icon: Layers },
  { id: "platforms", label: "All Platforms", icon: Cloud },
];

const syncFeatures = [
  { id: "note-sync", label: "Note-Sync", icon: FileText },
  { id: "calendar-sync", label: "Calendar-Sync", icon: CalendarDays },
  { id: "messenger-sync", label: "Messenger-Sync", icon: MessageCircle },
  { id: "notifications-sync", label: "Notifications-Sync", icon: Bell },
];

export const MegaSearchBar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["features"]);

  const handleTypeToggle = (typeId: string) => {
    setSelectedTypes(prev => 
      prev.includes(typeId) 
        ? prev.filter(t => t !== typeId)
        : [...prev, typeId]
    );
  };

  const handleSearch = () => {
    if (query.trim()) {
      const searchParams = new URLSearchParams({
        q: query,
        types: selectedTypes.join(',')
      });
      navigate(`/search?${searchParams.toString()}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getSelectedTypeLabels = () => {
    const allOptions = [...searchTypes, ...syncFeatures];
    return selectedTypes
      .map(id => allOptions.find(t => t.id === id)?.label)
      .filter(Boolean)
      .join(", ");
  };

  return (
    <div className="flex gap-2 w-full max-w-4xl">
      {/* Left: Multi-Select Search Type Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            className="w-[240px] justify-between font-normal text-left h-10"
          >
            <div className="flex items-center gap-2 truncate">
              <Search className="h-4 w-4 flex-shrink-0" />
              <span className="truncate text-sm">
                {selectedTypes.length === 0 
                  ? "Select search type" 
                  : selectedTypes.length === 1 
                    ? getSelectedTypeLabels()
                    : `${selectedTypes.length} types`
                }
              </span>
            </div>
            <ChevronDown className="h-4 w-4 ml-2 flex-shrink-0 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="start" 
          className="w-[280px] bg-popover border shadow-lg z-[100]"
          sideOffset={5}
        >
          <div className="max-h-[420px] overflow-y-auto">
            <div className="p-2 border-b sticky top-0 bg-popover z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">
                Search Context (Multi-Select)
              </p>
              <p className="text-xs text-muted-foreground">
                Choose where to search
              </p>
            </div>
            
            <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold">
              General Search
            </DropdownMenuLabel>
            {searchTypes.map((type) => {
              const Icon = type.icon;
              return (
                <DropdownMenuCheckboxItem
                  key={type.id}
                  checked={selectedTypes.includes(type.id)}
                  onCheckedChange={() => handleTypeToggle(type.id)}
                  className="cursor-pointer"
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {type.label}
                </DropdownMenuCheckboxItem>
              );
            })}
            
            <DropdownMenuSeparator />
            
            <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold">
              Platform Sync Features
            </DropdownMenuLabel>
            {syncFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <DropdownMenuCheckboxItem
                  key={feature.id}
                  checked={selectedTypes.includes(feature.id)}
                  onCheckedChange={() => handleTypeToggle(feature.id)}
                  className="cursor-pointer"
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {feature.label}
                </DropdownMenuCheckboxItem>
              );
            })}
          </div>
          
          {selectedTypes.length > 0 && (
            <>
              <DropdownMenuSeparator />
              <div className="p-2 sticky bottom-0 bg-popover border-t">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedTypes([])}
                  className="w-full text-xs"
                >
                  Clear All ({selectedTypes.length})
                </Button>
              </div>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Right: Text Input for Search Query */}
      <div className="flex-1 flex gap-2">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder={selectedTypes.length > 0 
              ? `Search in ${getSelectedTypeLabels()}...` 
              : "Select search type first..."
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={selectedTypes.length === 0}
            className="h-10"
          />
          {selectedTypes.length > 1 && (
            <Badge 
              variant="secondary" 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs"
            >
              {selectedTypes.length}
            </Badge>
          )}
        </div>
        <Button 
          onClick={handleSearch} 
          disabled={!query.trim() || selectedTypes.length === 0}
          className="px-6 h-10"
        >
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>
    </div>
  );
};
