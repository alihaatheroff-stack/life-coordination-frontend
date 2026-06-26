import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConditionalSectionsProps {
  selectedRole: string;
  onDataChange: (data: any) => void;
}

export const ConditionalSections = ({ selectedRole, onDataChange }: ConditionalSectionsProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [formData, setFormData] = useState<Record<string, any>>({});

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateData = (field: string, value: any) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onDataChange(updated);
  };

  const renderCareerSection = () => (
    <Card className="p-4 space-y-4">
      <button
        type="button"
        onClick={() => toggleSection('career')}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="text-lg font-semibold">Career Information (Optional)</h3>
        {expandedSections.career ? <ChevronUp /> : <ChevronDown />}
      </button>

      {expandedSections.career && (
        <div className="space-y-4 pt-4 border-t">
          <div>
            <Label>Employment Status</Label>
            <Select onValueChange={(v) => updateData('employment_status', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employed">Employed</SelectItem>
                <SelectItem value="seeking">Seeking Employment</SelectItem>
                <SelectItem value="freelance">Freelance/Contract</SelectItem>
                <SelectItem value="business_owner">Business Owner</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Career Field/Industry</Label>
            <Input
              placeholder="e.g., Technology, Healthcare, Ministry"
              onChange={(e) => updateData('career_field', e.target.value)}
            />
          </div>

          <div>
            <Label>Skills & Expertise</Label>
            <Textarea
              placeholder="List your key skills (comma separated)"
              onChange={(e) => updateData('skills', e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="remote_work"
              onCheckedChange={(checked) => updateData('remote_work_preference', checked)}
            />
            <Label htmlFor="remote_work">Open to remote work opportunities</Label>
          </div>

          <div>
            <Label>Looking For</Label>
            <Select onValueChange={(v) => updateData('looking_for', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full_time">Full-Time Position</SelectItem>
                <SelectItem value="freelance">Freelance Gigs</SelectItem>
                <SelectItem value="career_change">Career Change Guidance</SelectItem>
                <SelectItem value="networking">Networking & Connections</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </Card>
  );

  const renderBusinessSection = () => (
    <Card className="p-4 space-y-4">
      <button
        type="button"
        onClick={() => toggleSection('business')}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="text-lg font-semibold">Business Directory Information (Optional)</h3>
        {expandedSections.business ? <ChevronUp /> : <ChevronDown />}
      </button>

      {expandedSections.business && (
        <div className="space-y-4 pt-4 border-t">
          <div>
            <Label>Business Name</Label>
            <Input
              placeholder="Your business name"
              onChange={(e) => updateData('business_name', e.target.value)}
            />
          </div>

          <div>
            <Label>Business Type</Label>
            <Select onValueChange={(v) => updateData('business_type', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="service">Service-Based</SelectItem>
                <SelectItem value="product">Product-Based</SelectItem>
                <SelectItem value="ministry">Ministry/Non-Profit</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Industry/Category</Label>
            <Input
              placeholder="e.g., Construction, Counseling, Media"
              onChange={(e) => updateData('business_industry', e.target.value)}
            />
          </div>

          <div>
            <Label>Years in Operation</Label>
            <Input
              type="number"
              placeholder="Years"
              onChange={(e) => updateData('years_in_operation', e.target.value)}
            />
          </div>

          <div>
            <Label>Service Area</Label>
            <Select onValueChange={(v) => updateData('service_area', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local">Local Only</SelectItem>
                <SelectItem value="regional">Regional</SelectItem>
                <SelectItem value="national">National</SelectItem>
                <SelectItem value="international">International</SelectItem>
                <SelectItem value="online">Online/Virtual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Business Description</Label>
            <Textarea
              placeholder="Brief description of your business and services"
              onChange={(e) => updateData('business_description', e.target.value)}
            />
          </div>
        </div>
      )}
    </Card>
  );

  const renderVendorSection = () => (
    <Card className="p-4 space-y-4">
      <button
        type="button"
        onClick={() => toggleSection('vendor')}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="text-lg font-semibold">Multi-Vendor Marketplace (Optional)</h3>
        {expandedSections.vendor ? <ChevronUp /> : <ChevronDown />}
      </button>

      {expandedSections.vendor && (
        <div className="space-y-4 pt-4 border-t">
          <div>
            <Label>Products/Services Offered</Label>
            <Textarea
              placeholder="List what you'll be selling"
              onChange={(e) => updateData('vendor_offerings', e.target.value)}
            />
          </div>

          <div>
            <Label>Pricing Structure</Label>
            <Select onValueChange={(v) => updateData('pricing_structure', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select structure" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fixed">Fixed Pricing</SelectItem>
                <SelectItem value="tiered">Tiered Pricing</SelectItem>
                <SelectItem value="custom">Custom Quotes</SelectItem>
                <SelectItem value="subscription">Subscription-Based</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Estimated Inventory Size</Label>
            <Select onValueChange={(v) => updateData('inventory_size', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small (1-50 items)</SelectItem>
                <SelectItem value="medium">Medium (51-500 items)</SelectItem>
                <SelectItem value="large">Large (500+ items)</SelectItem>
                <SelectItem value="service">Service-Based (N/A)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Shipping Capabilities</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="local_pickup"
                  onCheckedChange={(checked) => updateData('local_pickup', checked)}
                />
                <Label htmlFor="local_pickup">Local Pickup</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="domestic_shipping"
                  onCheckedChange={(checked) => updateData('domestic_shipping', checked)}
                />
                <Label htmlFor="domestic_shipping">Domestic Shipping</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="international_shipping"
                  onCheckedChange={(checked) => updateData('international_shipping', checked)}
                />
                <Label htmlFor="international_shipping">International Shipping</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="digital_delivery"
                  onCheckedChange={(checked) => updateData('digital_delivery', checked)}
                />
                <Label htmlFor="digital_delivery">Digital Delivery</Label>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );

  // Render sections based on selected role
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground text-center">
        Expand any section below to provide additional information (all optional - skip what's not relevant)
      </p>
      
      {(selectedRole === 'professional' || selectedRole === 'client') && renderCareerSection()}
      {(selectedRole === 'professional' || selectedRole === 'believer' || selectedRole === 'non_believer') && renderBusinessSection()}
      {selectedRole === 'professional' && renderVendorSection()}

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => setExpandedSections({})}
      >
        Skip All Optional Sections
      </Button>
    </div>
  );
};