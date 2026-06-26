import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, ArrowRight } from "lucide-react";

interface CategoryOption {
  id: string;
  name: string;
  subcategories?: CategoryOption[];
}

const PSP_CATEGORIES: CategoryOption[] = [
  { id: "a", name: "A" },
  { id: "accountant", name: "  Accountant" },
  { id: "agents", name: "  Agents" },
  { id: "escrow-a", name: "  Escrow" },
  { id: "insurance", name: "  Insurance" },
  { id: "leasing-1", name: "    Leasing" },
  { id: "real-estate-ins", name: "    Real Estate" },
  { id: "selling", name: "    Selling" },
  { id: "buying", name: "    Buying" },
  { id: "leasing-2", name: "    Leasing" },
  { id: "all-ins", name: "    All" },
  { id: "appraisal", name: "  Appraisal" },
  { id: "asbestos", name: "  Asbestos" },
  { id: "attorney", name: "  Attorney" },
  { id: "b", name: "B" },
  { id: "book-keeper", name: "  Book-Keeper" },
  { id: "broker", name: "  Broker" },
  { id: "builder", name: "  Builder" },
  { id: "c", name: "C" },
  { id: "cleaner", name: "  Cleaner" },
  { id: "concrete", name: "  Concrete" },
  { id: "contractor", name: "  Contractor" },
  { id: "construction", name: "  Construction" },
  { id: "consultant", name: "  Consultant" },
  { id: "crowdfunding", name: "  Crowdfunding" },
  { id: "d", name: "D" },
  { id: "developer", name: "  Developer" },
  { id: "e", name: "E" },
  { id: "electrician", name: "  Electrician" },
  { id: "escrow-e", name: "  Escrow" },
  { id: "g", name: "G" },
  { id: "gardening", name: "  Gardening" },
  { id: "h", name: "H" },
  { id: "hvac", name: "  HVAC" },
  { id: "i", name: "I" },
  { id: "investor", name: "  Investor" },
  { id: "j", name: "J" },
  { id: "janitorial", name: "  Janitorial" },
  { id: "l", name: "L" },
  { id: "landscaper", name: "  Landscaper" },
  { id: "loan", name: "  Loan" },
  { id: "loan-executive", name: "  Loan Executive" },
  { id: "loan-originator", name: "  Loan Originator" },
  { id: "loan-processor", name: "  Loan Processor" },
  { id: "m", name: "M" },
  { id: "mortgage", name: "  Mortgage" },
  { id: "movers", name: "  Movers" },
  { id: "p", name: "P" },
  { id: "painter", name: "  Painter" },
  { id: "pavement", name: "  Pavement" },
  { id: "indoor", name: "  Indoor" },
  { id: "outdoor-pave", name: "  Outdoor" },
  { id: "stone", name: "  Stone" },
  { id: "pest-professional", name: "  Pest professional" },
  { id: "plumber", name: "  Plumber" },
  { id: "pool", name: "  Pool" },
  { id: "pressure-washer", name: "  Pressure washer" },
  { id: "r", name: "R" },
  { id: "real-estate", name: "  Real Estate" },
  { id: "roofing", name: "  Roofing" },
  { id: "s", name: "S" },
  { id: "sand-blasting", name: "  Sand-blasting" },
  { id: "solar", name: "  Solar" },
  { id: "squat-removal", name: "  Squat-removal" },
  { id: "t", name: "T" },
  { id: "transaction-coordinator", name: "  Transaction coordinator" },
  { id: "trash-bin-cleaner", name: "  Trash bin cleaner" },
  { id: "w", name: "W" },
  { id: "window-cleaner", name: "  Window cleaner" },
  { id: "wielder", name: "  Wielder" },
  { id: "wholesaler", name: "  Wholesaler" },
];

const FIELD_OPTIONS: CategoryOption[] = [
  { id: "commercial", name: "Commercial" },
  { id: "retail", name: "  Retail" },
  { id: "single", name: "  Single" },
  { id: "anchor", name: "  Anchor" },
  { id: "mail", name: "  Mail" },
  { id: "strip", name: "  Strip" },
  { id: "outdoor-1", name: "  Outdoor" },
  { id: "recreational", name: "Recreational" },
  { id: "water-park", name: "  Water park" },
  { id: "amusement-park", name: "  Amusement park" },
  { id: "businesses", name: "Businesses" },
  { id: "all-of-above-1", name: "All of the above" },
  { id: "multi-unit", name: "Multi-Unit 4+" },
  { id: "sky-scraper", name: "  Sky-Scraper" },
  { id: "living", name: "  Living" },
  { id: "hospital", name: "  Hospital" },
  { id: "hotel", name: "  Hotel" },
  { id: "motel", name: "  Motel" },
  { id: "mobile-home-park", name: "  Mobile home park" },
  { id: "all-of-above-2", name: "  All of the above" },
  { id: "industrial", name: "Industrial" },
  { id: "factories", name: "  Factories" },
  { id: "fabrications", name: "  Fabrication's" },
  { id: "warehouse", name: "  Warehouse" },
  { id: "distributions", name: "  Distribution's" },
  { id: "junk-yards", name: "  Junk Yards" },
  { id: "all-of-above-3", name: "  All of the above" },
  { id: "agriculture", name: "Agriculture" },
  { id: "crops", name: "  Crop's" },
  { id: "livestock", name: "  Livestock" },
  { id: "acreage-ag", name: "  Acreage" },
  { id: "all-of-above-4", name: "  All of the above" },
  { id: "residential", name: "Residential" },
  { id: "house", name: "  House" },
  { id: "4-units", name: "  -4 Unit's" },
  { id: "condos", name: "  Condo's" },
  { id: "all-of-above-5", name: "  All of the above" },
  { id: "other", name: "Other" },
  { id: "land", name: "  Land" },
  { id: "mixed-use", name: "  Mixed-Use" },
  { id: "water-front", name: "  Water-Front" },
  { id: "hills-mountains", name: "  Hills-Mountain's" },
  { id: "acreage-other", name: "  Acreage" },
  { id: "land-development", name: "  Land Development" },
  { id: "all-of-above-6", name: "  All of the above" },
  { id: "all-of-above-final", name: "All of the above" },
];

interface CategoryFilterProps {
  onSelectionChange?: (filters: any) => void;
}

export const CategoryFilter = ({ onSelectionChange }: CategoryFilterProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [professionalType, setProfessionalType] = useState("service");
  const [selectedPSP, setSelectedPSP] = useState<string[]>([]);
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [priceDemo, setPriceDemo] = useState("luxury");
  const [location, setLocation] = useState("");
  const [percentageShare, setPercentageShare] = useState("");
  const [motive, setMotive] = useState("");

  const togglePSP = (id: string) => {
    setSelectedPSP((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleField = (id: string) => {
    setSelectedFields((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    onSelectionChange?.({
      searchTerm,
      professionalType,
      selectedPSP,
      selectedFields,
      priceDemo,
      location,
      percentageShare,
      motive,
    });
  };

  const renderPSPOptions = () => {
    return PSP_CATEGORIES.map((category) => (
      <div key={category.id} className="flex items-center space-x-2 py-0.5">
        <Checkbox
          id={category.id}
          checked={selectedPSP.includes(category.id)}
          onCheckedChange={() => togglePSP(category.id)}
        />
        <Label htmlFor={category.id} className="text-xs cursor-pointer whitespace-pre">
          {category.name}
        </Label>
      </div>
    ));
  };

  const renderFieldOptions = () => {
    return FIELD_OPTIONS.map((category) => (
      <div key={category.id} className="flex items-center space-x-2 py-0.5">
        <Checkbox
          id={category.id}
          checked={selectedFields.includes(category.id)}
          onCheckedChange={() => toggleField(category.id)}
        />
        <Label htmlFor={category.id} className="text-xs cursor-pointer whitespace-pre">
          {category.name}
        </Label>
      </div>
    ));
  };

  return (
    <Card className="w-full">
      <CardContent className="p-3 space-y-3">
        {/* Search */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Find</Label>
          <Input
            placeholder="(Ex. Service, Profile, Agency)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-background h-8 text-xs"
          />
        </div>

        {/* Professional Type - Dropdown */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Service/Profile/Agency</Label>
          <Select value={professionalType} onValueChange={setProfessionalType}>
            <SelectTrigger className="bg-background h-8 text-xs">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="service" className="text-xs">Service</SelectItem>
              <SelectItem value="profile" className="text-xs">Profile</SelectItem>
              <SelectItem value="agency" className="text-xs">Agency</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* A-Z PSP Multiselect - All visible by default */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">A-Z PSP</Label>
          <ScrollArea className="h-48 border rounded-md bg-background p-2">
            <div className="space-y-0.5">{renderPSPOptions()}</div>
          </ScrollArea>
        </div>

        {/* Fields Multiselect - All visible by default */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Fields</Label>
          <ScrollArea className="h-48 border rounded-md bg-background p-2">
            <div className="space-y-0.5">{renderFieldOptions()}</div>
          </ScrollArea>
        </div>

        {/* Price Demography - Dropdown */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Price Demography</Label>
          <Select value={priceDemo} onValueChange={setPriceDemo}>
            <SelectTrigger className="bg-background h-8 text-xs">
              <SelectValue placeholder="Select price range" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="luxury" className="text-xs ml-4">Luxury</SelectItem>
              <SelectItem value="mid" className="text-xs ml-4">Mid</SelectItem>
              <SelectItem value="economic" className="text-xs ml-4">Economic</SelectItem>
              <SelectItem value="all" className="text-xs">All of the above</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Location */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Location</Label>
          <div className="relative">
            <Input
              placeholder="Location (Share location - consent)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="h-8 text-xs"
            />
            <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
          </div>
        </div>

        {/* Percentage Share - Dropdown */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Percentage Share (If willing to train)</Label>
          <Select value={percentageShare} onValueChange={setPercentageShare}>
            <SelectTrigger className="bg-background h-8 text-xs">
              <SelectValue placeholder="Select percentage" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="50" className="text-xs ml-4">50%</SelectItem>
              <SelectItem value="40" className="text-xs ml-4">40%</SelectItem>
              <SelectItem value="35" className="text-xs ml-4">35%</SelectItem>
              <SelectItem value="25" className="text-xs ml-4">25%</SelectItem>
              <SelectItem value="na" className="text-xs ml-4">Un-applicable</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Willing to Train */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Willing to Train</Label>
          <Select>
            <SelectTrigger className="bg-background h-8 text-xs">
              <SelectValue placeholder="Yes or No" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="yes" className="text-xs">Yes</SelectItem>
              <SelectItem value="no" className="text-xs">No</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Agent Experience */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Agent Experience</Label>
          <Input
            placeholder="Agent Experience"
            className="h-8 text-xs"
          />
        </div>

        {/* Motive - Dropdown */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Motive</Label>
          <Select value={motive} onValueChange={setMotive}>
            <SelectTrigger className="bg-background h-8 text-xs">
              <SelectValue placeholder="(Serious, Wasting Time)" />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              <SelectItem value="a" className="text-xs ml-4">A; Have too...</SelectItem>
              <SelectItem value="b" className="text-xs ml-4">B; Eventually; Sometime...</SelectItem>
              <SelectItem value="c" className="text-xs ml-4">C; ...Wasting Time</SelectItem>
              <SelectItem value="unsure" className="text-xs ml-4">Unsure</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Languages */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Languages</Label>
          <Input
            placeholder="Languages"
            className="h-8 text-xs"
          />
        </div>

        {/* Zip Code Radius */}
        <div>
          <Label className="text-xs font-semibold mb-1 block">Radius of Zip-Code</Label>
          <Input
            placeholder="Radius"
            className="h-8 text-xs"
          />
        </div>

        {/* Submit Button */}
        <Button onClick={handleSubmit} className="w-full h-8 text-xs">
          Apply Filters
        </Button>
      </CardContent>
    </Card>
  );
};
