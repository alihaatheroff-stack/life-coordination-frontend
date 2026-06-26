import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FilterOption {
  value: string;
  label: string;
  nextFilter?: string;
}

interface DynamicFilter {
  id: string;
  label: string;
  options: FilterOption[];
  dependsOn?: string;
  dependsOnValue?: string;
}

const FILTER_CONFIGS: Record<string, DynamicFilter[]> = {
  "mortgage-consultant": [
    {
      id: "service-type",
      label: "Service Type",
      options: [
        { value: "purchase", label: "Purchase Loan", nextFilter: "loan-type" },
        { value: "refinance", label: "Refinance", nextFilter: "loan-type" },
        { value: "heloc", label: "HELOC", nextFilter: "credit-score" }
      ]
    },
    {
      id: "loan-type",
      label: "Loan Type",
      dependsOn: "service-type",
      options: [
        { value: "conventional", label: "Conventional", nextFilter: "credit-score" },
        { value: "fha", label: "FHA", nextFilter: "credit-score" },
        { value: "va", label: "VA Loan", nextFilter: "credit-score" },
        { value: "jumbo", label: "Jumbo", nextFilter: "credit-score" }
      ]
    },
    {
      id: "credit-score",
      label: "Credit Score Range",
      dependsOn: "loan-type",
      options: [
        { value: "740+", label: "Over 740+ Credit Score", nextFilter: "loan-term" },
        { value: "680-739", label: "680-739 Credit Score", nextFilter: "loan-term" },
        { value: "620-679", label: "620-679 Credit Score", nextFilter: "loan-term" }
      ]
    },
    {
      id: "loan-term",
      label: "Loan Term (Years)",
      dependsOn: "credit-score",
      options: [
        { value: "30", label: "30 Year" },
        { value: "15", label: "15 Year" },
        { value: "10", label: "10 Year" },
        { value: "5", label: "5 Year" }
      ]
    }
  ],
  "trades": [
    {
      id: "trade-type",
      label: "Trade Specialty",
      options: [
        { value: "plumbing", label: "Plumbing", nextFilter: "pricing" },
        { value: "electrical", label: "Electrical", nextFilter: "pricing" },
        { value: "hvac", label: "HVAC", nextFilter: "pricing" },
        { value: "general", label: "General Contractor", nextFilter: "pricing" }
      ]
    },
    {
      id: "pricing",
      label: "Price per Sq. Ft.",
      dependsOn: "trade-type",
      options: [
        { value: "budget", label: "$10-20 per sq. ft." },
        { value: "mid", label: "$20-35 per sq. ft." },
        { value: "premium", label: "$35+ per sq. ft." }
      ]
    }
  ],
  "agent": [
    {
      id: "agent-specialty",
      label: "Specialty",
      options: [
        { value: "buyer", label: "Buyer's Agent", nextFilter: "property-type" },
        { value: "seller", label: "Seller's Agent", nextFilter: "property-type" },
        { value: "dual", label: "Dual Agent", nextFilter: "property-type" }
      ]
    },
    {
      id: "property-type",
      label: "Property Type",
      dependsOn: "agent-specialty",
      options: [
        { value: "residential", label: "Residential", nextFilter: "price-range" },
        { value: "commercial", label: "Commercial", nextFilter: "price-range" },
        { value: "land", label: "Land/Agricultural", nextFilter: "price-range" }
      ]
    },
    {
      id: "price-range",
      label: "Price Range",
      dependsOn: "property-type",
      options: [
        { value: "under-200k", label: "Under $200K" },
        { value: "200k-500k", label: "$200K - $500K" },
        { value: "500k-1m", label: "$500K - $1M" },
        { value: "1m+", label: "Over $1M" }
      ]
    }
  ]
};

interface DynamicFiltersProps {
  pspType: string;
  onFilterChange?: (filters: Record<string, string>) => void;
}

export const DynamicFilters = ({ pspType, onFilterChange }: DynamicFiltersProps) => {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({});
  const [activeFilters, setActiveFilters] = useState<DynamicFilter[]>([]);

  const filters = FILTER_CONFIGS[pspType] || [];

  useEffect(() => {
    // Reset filters when PSP type changes
    setSelectedFilters({});
    if (filters.length > 0) {
      setActiveFilters([filters[0]]);
    }
  }, [pspType]);

  useEffect(() => {
    // Update active filters based on selections
    const newActiveFilters: DynamicFilter[] = [];
    
    filters.forEach((filter) => {
      if (!filter.dependsOn) {
        // Always show first-level filters
        newActiveFilters.push(filter);
      } else if (selectedFilters[filter.dependsOn]) {
        // Show dependent filters if their dependency is satisfied
        newActiveFilters.push(filter);
      }
    });

    setActiveFilters(newActiveFilters);
  }, [selectedFilters, filters]);

  const handleFilterChange = (filterId: string, value: string) => {
    const newFilters = { ...selectedFilters, [filterId]: value };
    
    // Clear any filters that depend on filters after this one
    const currentFilterIndex = filters.findIndex(f => f.id === filterId);
    filters.slice(currentFilterIndex + 1).forEach(filter => {
      delete newFilters[filter.id];
    });

    setSelectedFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  if (filters.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Refine Your Search</CardTitle>
        <p className="text-sm text-muted-foreground">
          Each selection unlocks more specific options
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeFilters.map((filter, index) => (
          <div key={filter.id} className="space-y-2 animate-fade-in">
            <label className="text-sm font-medium flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold">
                {index + 1}
              </span>
              {filter.label}
            </label>
            <Select
              value={selectedFilters[filter.id] || ""}
              onValueChange={(value) => handleFilterChange(filter.id, value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={`Select ${filter.label.toLowerCase()}...`} />
              </SelectTrigger>
              <SelectContent className="bg-card border shadow-lg z-50">
                {filter.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}

        {Object.keys(selectedFilters).length > 0 && (
          <div className="pt-4 border-t">
            <button
              onClick={() => setSelectedFilters({})}
              className="text-sm text-primary hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
