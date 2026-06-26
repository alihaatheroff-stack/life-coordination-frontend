import React, { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterState {
  category: string[];
  subcategory: string[];
  field: string[];
  condition: string[];
  motive: string[];
  training: string[];
  priceTier: string[];
}

interface FilterPanelProps {
  onSearch?: (filters: FilterState) => void;
  onFilterChange?: (filters: FilterState) => void;
  className?: string;
}

// Dynamic filter options based on selections
const FILTER_OPTIONS = {
  category: [
    { value: "Service", label: "Service" },
    { value: "Profile", label: "Profile" },
    { value: "Agency", label: "Agency" },
  ],
  subcategory: {
    Service: [
      { value: "Architect", label: "Architect" },
      { value: "Agent", label: "Real Estate Agent" },
      { value: "Builder", label: "Builder" },
      { value: "Consultant", label: "Consultant" },
      { value: "Investor", label: "Investor" },
      { value: "Developer", label: "Developer" },
      { value: "Mortgage", label: "Mortgage Consultant" },
    ],
    Profile: [
      { value: "Individual", label: "Individual Professional" },
      { value: "Company", label: "Company Profile" },
      { value: "Startup", label: "Startup" },
    ],
    Agency: [
      { value: "Real Estate", label: "Real Estate Agency" },
      { value: "Construction", label: "Construction Agency" },
      { value: "Investment", label: "Investment Firm" },
      { value: "Mortgage", label: "Mortgage Firm" },
    ],
  },
  field: {
    Architect: [
      { value: "Commercial", label: "Commercial" },
      { value: "Residential", label: "Residential" },
      { value: "Industrial", label: "Industrial" },
      { value: "Mixed-use", label: "Mixed-use" },
    ],
    Agent: [
      { value: "Commercial", label: "Commercial" },
      { value: "Residential", label: "Residential" },
      { value: "Land", label: "Land" },
      { value: "Luxury", label: "Luxury Properties" },
    ],
    Mortgage: [
      { value: "Conventional", label: "Conventional Loans" },
      { value: "FHA", label: "FHA Loans" },
      { value: "VA", label: "VA Loans" },
      { value: "Commercial", label: "Commercial Loans" },
    ],
    default: [
      { value: "Commercial", label: "Commercial" },
      { value: "Residential", label: "Residential" },
      { value: "Industrial", label: "Industrial" },
      { value: "Mixed-use", label: "Mixed-use" },
    ],
  },
  condition: [
    { value: "New Construction", label: "New Construction" },
    { value: "Excellent", label: "Excellent" },
    { value: "Good", label: "Good" },
    { value: "Fair", label: "Fair" },
    { value: "Needs Renovation", label: "Needs Renovation" },
    { value: "Burned", label: "Burned" },
    { value: "Vacant", label: "Vacant" },
  ],
  motive: [
    { value: "Serious", label: "Serious Buyer/Investor" },
    { value: "Exploring", label: "Exploring Options" },
    { value: "Research", label: "Market Research" },
    { value: "Urgent", label: "Urgent Need" },
  ],
  training: [
    { value: "Yes", label: "Yes, willing to train" },
    { value: "No", label: "No training needed" },
    { value: "Maybe", label: "Open to discussion" },
  ],
  priceTier: [
    { value: "Luxury", label: "Luxury ($1M+)" },
    { value: "Premium", label: "Premium ($500K-$1M)" },
    { value: "Mid-range", label: "Mid-range ($200K-$500K)" },
    { value: "Affordable", label: "Affordable ($100K-$200K)" },
    { value: "Budget", label: "Budget (Under $100K)" },
  ],
};

const FilterPanel = ({ onSearch, onFilterChange, className }: FilterPanelProps) => {
  const [filters, setFilters] = useState<FilterState>({
    category: [],
    subcategory: [],
    field: [],
    condition: [],
    motive: [],
    training: [],
    priceTier: [],
  });

  // Notify parent of filter changes
  useEffect(() => {
    onFilterChange?.(filters);
  }, [filters, onFilterChange]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => {
      const currentValues = prev[key];
      let updated: string[];
      
      // Toggle value in array
      if (currentValues.includes(value)) {
        updated = currentValues.filter(v => v !== value);
      } else {
        updated = [...currentValues, value];
      }
      
      const newFilters = { ...prev, [key]: updated };
      
      // Clear dependent filters when parent changes
      if (key === "category") {
        newFilters.subcategory = [];
        newFilters.field = [];
      }
      if (key === "subcategory") {
        newFilters.field = [];
      }
      
      return newFilters;
    });
  };

  const removeFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key].filter(v => v !== value)
    }));
  };

  const handleSearch = () => {
    const selectedFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value.length > 0)
    );
    console.log("Search Filters:", selectedFilters);
    onSearch?.(filters);
  };

  const clearAllFilters = () => {
    setFilters({
      category: [],
      subcategory: [],
      field: [],
      condition: [],
      motive: [],
      training: [],
      priceTier: [],
    });
  };

  // Get dynamic options based on selections
  const getSubcategoryOptions = () => {
    if (filters.category.length === 0) return [];
    // Get options for the first selected category
    return FILTER_OPTIONS.subcategory[filters.category[0] as keyof typeof FILTER_OPTIONS.subcategory] || [];
  };

  const getFieldOptions = () => {
    if (filters.subcategory.length === 0) return FILTER_OPTIONS.field.default;
    // Get options for the first selected subcategory
    return FILTER_OPTIONS.field[filters.subcategory[0] as keyof typeof FILTER_OPTIONS.field] || FILTER_OPTIONS.field.default;
  };

  const selectedCount = Object.values(filters).reduce((acc, arr) => acc + arr.length, 0);

  const filterLabels: Record<keyof FilterState, string> = {
    category: "Category",
    subcategory: "Subcategory",
    field: "Field",
    condition: "Property Condition",
    motive: "Motive",
    training: "Willing to Train",
    priceTier: "Price Tier",
  };

  return (
    <div className={cn("w-full space-y-4 p-6 bg-card rounded-lg border transition-all duration-300", className)}>
      {/* Header with Clear All */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-lg font-semibold">Search Filters</h3>
          {selectedCount > 0 && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {selectedCount} filter{selectedCount !== 1 ? 's' : ''} selected
            </p>
          )}
        </div>
        {selectedCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="h-8 text-xs gap-1 hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="h-3 w-3" />
            Clear All
          </Button>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2 animate-fade-in">
        <label className="text-sm font-medium text-foreground">Category</label>
        <div className="space-y-2">
          {FILTER_OPTIONS.category.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
              <input
                type="checkbox"
                checked={filters.category.includes(opt.value)}
                onChange={() => handleFilterChange("category", opt.value)}
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Subcategory - Only show if Category is selected */}
      {filters.category.length > 0 && (
        <div className="space-y-2 animate-fade-in">
          <label className="text-sm font-medium text-foreground">Subcategory</label>
          <div className="space-y-2">
            {getSubcategoryOptions().map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.subcategory.includes(opt.value)}
                  onChange={() => handleFilterChange("subcategory", opt.value)}
                  className="w-4 h-4 rounded border-input"
                />
                <span className="text-sm">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Field - Only show if Subcategory is selected */}
      {filters.subcategory.length > 0 && (
        <div className="space-y-2 animate-fade-in">
          <label className="text-sm font-medium text-foreground">Field</label>
          <div className="space-y-2">
            {getFieldOptions().map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={filters.field.includes(opt.value)}
                  onChange={() => handleFilterChange("field", opt.value)}
                  className="w-4 h-4 rounded border-input"
                />
                <span className="text-sm">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Property Condition */}
      <div className="space-y-2 animate-fade-in">
        <label className="text-sm font-medium text-foreground">Property Condition</label>
        <div className="space-y-2">
          {FILTER_OPTIONS.condition.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
              <input
                type="checkbox"
                checked={filters.condition.includes(opt.value)}
                onChange={() => handleFilterChange("condition", opt.value)}
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Motive */}
      <div className="space-y-2 animate-fade-in">
        <label className="text-sm font-medium text-foreground">Motive</label>
        <div className="space-y-2">
          {FILTER_OPTIONS.motive.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
              <input
                type="checkbox"
                checked={filters.motive.includes(opt.value)}
                onChange={() => handleFilterChange("motive", opt.value)}
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Willing to Train */}
      <div className="space-y-2 animate-fade-in">
        <label className="text-sm font-medium text-foreground">Willing to Train</label>
        <div className="space-y-2">
          {FILTER_OPTIONS.training.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
              <input
                type="checkbox"
                checked={filters.training.includes(opt.value)}
                onChange={() => handleFilterChange("training", opt.value)}
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Tier */}
      <div className="space-y-2 animate-fade-in">
        <label className="text-sm font-medium text-foreground">Price Tier</label>
        <div className="space-y-2">
          {FILTER_OPTIONS.priceTier.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded transition-colors">
              <input
                type="checkbox"
                checked={filters.priceTier.includes(opt.value)}
                onChange={() => handleFilterChange("priceTier", opt.value)}
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Selected Filters as Tags */}
      {selectedCount > 0 && (
        <div className="pt-4 border-t animate-fade-in">
          <p className="text-xs font-medium text-muted-foreground mb-2">Selected Filters:</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters)
              .filter(([_, values]) => values.length > 0)
              .flatMap(([key, values]) =>
                values.map(value => (
                  <Badge
                    key={`${key}-${value}`}
                    variant="secondary"
                    className="gap-1 pr-1 hover:bg-secondary/80 transition-colors cursor-pointer group"
                    onClick={() => removeFilter(key as keyof FilterState, value)}
                  >
                    <span className="text-xs">
                      <strong>{filterLabels[key as keyof FilterState]}:</strong> {value}
                    </span>
                    <X className="h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </Badge>
                ))
              )}
          </div>
        </div>
      )}

      {/* Search Button */}
      <Button 
        onClick={handleSearch}
        className="w-full bg-[#8B4513] hover:bg-[#723A0F] text-white mt-4 transition-all duration-200 hover:shadow-lg"
        size="lg"
      >
        Search ({selectedCount})
      </Button>
    </div>
  );
};

export default FilterPanel;
