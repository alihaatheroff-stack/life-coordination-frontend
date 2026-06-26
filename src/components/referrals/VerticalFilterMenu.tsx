import { useState, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterOption {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  dependsOn?: string;
  options?: { value: string; label: string }[];
}

interface VerticalFilterMenuProps {
  onFilterChange?: (selections: Record<string, string>) => void;
  className?: string;
  showPaymentFilters?: boolean;
  compact?: boolean;
}

// Dynamic hierarchical filters matching Bubble demo behavior
const BASE_FILTERS: FilterOption[] = [
  {
    id: "service-type",
    label: "Service Type",
    value: "service-type",
    placeholder: "Ex. Agent, Mortgage Consultant...",
    options: [
      { value: "agent", label: "💼 Real Estate Agent" },
      { value: "mortgage-consultant", label: "🏦 Mortgage Consultant" },
      { value: "general-contractor", label: "🔨 General Contractor" },
    ]
  },
  {
    id: "specialty",
    label: "Specialty",
    value: "specialty",
    placeholder: "Select specialty...",
    dependsOn: "service-type",
    options: [] // Will be populated dynamically
  },
  {
    id: "fields",
    label: "Fields",
    value: "fields",
    placeholder: "Ex. Commercial, Residential...",
    dependsOn: "specialty",
    options: [
      { value: "commercial", label: "Commercial" },
      { value: "residential", label: "Residential" },
      { value: "agricultural", label: "Agricultural" },
      { value: "industrial", label: "Industrial" },
    ]
  },
  {
    id: "property-condition",
    label: "Property Condition",
    value: "property-condition",
    placeholder: "Ex. New Construction, Burned...",
    dependsOn: "service-type",
    options: [
      { value: "new-construction", label: "New Construction" },
      { value: "burned", label: "Burned" },
      { value: "vacant", label: "Vacant" },
      { value: "tenant-occupied", label: "Tenant Occupied" },
    ]
  },
  {
    id: "loan-type",
    label: "Loan Type",
    value: "loan-type",
    placeholder: "Ex. Conventional, FHA...",
    dependsOn: "service-type",
    options: [
      { value: "conventional", label: "Conventional" },
      { value: "fha", label: "FHA" },
      { value: "va-loan", label: "VA Loan" },
      { value: "jumbo", label: "Jumbo" },
    ]
  },
  {
    id: "credit-score",
    label: "Credit Score Range",
    value: "credit-score",
    placeholder: "Select credit score range...",
    dependsOn: "loan-type",
    options: [
      { value: "740+", label: "Over 740+" },
      { value: "680-739", label: "680-739" },
      { value: "620-679", label: "620-679" },
    ]
  },
  {
    id: "loan-term",
    label: "Term Length (Years)",
    value: "loan-term",
    placeholder: "Select term length...",
    dependsOn: "credit-score",
    options: [
      { value: "30", label: "30 Year" },
      { value: "15", label: "15 Year" },
      { value: "10", label: "10 Year" },
      { value: "5", label: "5 Year" },
    ]
  },
  {
    id: "pricing",
    label: "Price Range",
    value: "pricing",
    placeholder: "Ex. Luxury, Mid, Economic...",
    dependsOn: "service-type",
    options: [
      { value: "luxury", label: "Luxury ($35+ per sq. ft.)" },
      { value: "mid", label: "Mid ($20-35 per sq. ft.)" },
      { value: "economic", label: "Economic ($10-20 per sq. ft.)" },
    ]
  },
];

const PAYMENT_FILTERS: FilterOption[] = [
  {
    id: "payment-packet",
    label: "Payment Packet",
    value: "payment-packet",
    placeholder: "Select frequency...",
    options: [
      { value: "weekly", label: "Weekly" },
      { value: "monthly", label: "Monthly" },
      { value: "yearly", label: "Yearly" },
    ]
  },
  {
    id: "tier-selection",
    label: "Tier Selection",
    value: "tier-selection",
    placeholder: "Select tier...",
    options: [
      { value: "basic", label: "Basic" },
      { value: "standard", label: "Standard" },
      { value: "advanced", label: "Advanced" },
    ]
  },
  {
    id: "payment-methods",
    label: "Payment Methods",
    value: "payment-methods",
    placeholder: "Select method...",
    options: [
      { value: "cash", label: "Cash" },
      { value: "credit", label: "Credit" },
    ]
  },
  {
    id: "payment-terms",
    label: "Payment Terms",
    value: "payment-terms",
    placeholder: "Select terms...",
    options: [
      { value: "half-now-half-later", label: "Half now, half after service" },
      { value: "full-upfront", label: "Full payment upfront" },
      { value: "on-completion", label: "On completion" },
    ]
  },
  {
    id: "willing-to-train",
    label: "Willing to Train",
    value: "willing-to-train",
    placeholder: "Select...",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ]
  },
  {
    id: "motive",
    label: "Motive",
    value: "motive",
    placeholder: "Serious, Wasting time...",
    options: [
      { value: "serious", label: "Serious" },
      { value: "exploring", label: "Exploring" },
      { value: "researching", label: "Researching" },
    ]
  },
];

export const VerticalFilterMenu = ({ 
  onFilterChange, 
  className,
  showPaymentFilters = false,
  compact = false
}: VerticalFilterMenuProps) => {
  const [selections, setSelections] = useState<Record<string, string>>({});

  const allFilters = showPaymentFilters 
    ? [...BASE_FILTERS, ...PAYMENT_FILTERS]
    : BASE_FILTERS;

  useEffect(() => {
    onFilterChange?.(selections);
  }, [selections, onFilterChange]);

  const handleSelectChange = (filterId: string, value: string) => {
    setSelections(prev => {
      const updated = { ...prev, [filterId]: value };
      
      // Clear dependent filters when parent changes
      const clearedSelections = { ...updated };
      allFilters.forEach(filter => {
        if (filter.dependsOn === filterId) {
          delete clearedSelections[filter.id];
        }
      });
      
      return clearedSelections;
    });
  };

  const clearAll = () => {
    setSelections({});
  };

  const shouldShowFilter = (filter: FilterOption): boolean => {
    if (!filter.dependsOn) return true;
    
    const parentValue = selections[filter.dependsOn];
    if (!parentValue) return false;
    
    // Show filter if parent has a value
    return true;
  };

  const selectedCount = Object.keys(selections).length;

  return (
    <div className={cn(
      "flex flex-col bg-card rounded-lg transition-all duration-300",
      compact ? "gap-3" : "h-full border gap-0"
    )}>
      {!compact && (
        <div className="flex items-center justify-between p-4 border-b bg-muted/30">
          <div>
            <h3 className="font-semibold text-lg">Filters</h3>
            {selectedCount > 0 && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {selectedCount} selected
              </p>
            )}
          </div>
          {selectedCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="h-8 text-xs gap-1"
            >
              <X className="h-3 w-3" />
              Clear All
            </Button>
          )}
        </div>
      )}

      <div className={cn(
        compact ? "space-y-3" : "flex-1"
      )}>
        <ScrollArea className={cn(!compact && "h-full")}>
          <div className={cn(compact ? "space-y-3" : "p-4 space-y-4")}>
            {allFilters.filter(shouldShowFilter).map((filter) => (
              <div 
                key={filter.id} 
                className={cn(
                  "space-y-2 animate-fade-in",
                  compact && "w-full"
                )}
              >
                <label 
                  htmlFor={filter.id}
                  className="text-sm font-medium text-foreground"
                >
                  {filter.label}
                </label>
                <Select
                  value={selections[filter.id] || ""}
                  onValueChange={(value) => handleSelectChange(filter.id, value)}
                >
                  <SelectTrigger 
                    id={filter.id}
                    className={cn(
                      "w-full bg-background border-input transition-all duration-200",
                      "hover:border-primary/50 focus:border-primary",
                      "data-[state=open]:border-primary"
                    )}
                  >
                    <SelectValue placeholder={filter.placeholder || "Select..."} />
                  </SelectTrigger>
                  <SelectContent className="z-[100]">
                    {filter.options?.map((option) => (
                      <SelectItem 
                        key={option.value} 
                        value={option.value}
                        className="cursor-pointer"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {!compact && selectedCount > 0 && (
        <div className="p-4 border-t bg-muted/30 animate-fade-in">
          <div className="flex flex-wrap gap-2">
            {Object.entries(selections).map(([filterId, value]) => {
              const filter = allFilters.find(f => f.id === filterId);
              const option = filter?.options?.find(o => o.value === value);
              
              return (
                <div
                  key={filterId}
                  className={cn(
                    "flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-medium",
                    "transition-all duration-200 hover:bg-primary/20"
                  )}
                >
                  <span>{option?.label || value}</span>
                  <button
                    onClick={() => {
                      setSelections(prev => {
                        const updated = { ...prev };
                        delete updated[filterId];
                        return updated;
                      });
                    }}
                    className="hover:bg-primary/30 rounded-full p-0.5 transition-colors"
                    aria-label={`Remove ${filter?.label}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {compact && selectedCount > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearAll}
          className="w-full mt-2"
        >
          <X className="h-3 w-3 mr-1" />
          Clear All Filters
        </Button>
      )}
    </div>
  );
};
