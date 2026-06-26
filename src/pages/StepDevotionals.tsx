import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BookOpen, Calendar, MapPin, Tag, Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { BibleTopicFilter } from "@/components/devotionals/BibleTopicFilter";
import { PracticeSection } from "@/components/devotionals/PracticeSection";
import { AccountabilityPartner } from "@/components/devotionals/AccountabilityPartner";
import { useStepDevotionals } from "@/hooks/useStepDevotionals";

const StepDevotionals = () => {
  const navigate = useNavigate();
  const {
    filteredDevotionals,
    loading,
    selectedState,
    setSelectedState,
    selectedTopic,
    setSelectedTopic,
    activeType,
    setActiveType,
    topics,
  } = useStepDevotionals();
  const [openState, setOpenState] = useState(false);
  const [openTopic, setOpenTopic] = useState(false);
  const [activeSection, setActiveSection] = useState<"devotionals" | "topics" | "practice" | "accountability">("devotionals");

  // Worldwide states and regions
  const worldwideStates = [
    "All States",
    // USA
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
    "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
    "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
    "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
    "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
    // Canada
    "Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Ontario", "Prince Edward Island", "Quebec", "Saskatchewan",
    // Nigeria
    "Abia", "Abuja", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River",
    "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
    "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun",
    "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
    // UK
    "England", "Scotland", "Wales", "Northern Ireland", "London",
    // Australia
    "New South Wales", "Victoria", "Queensland", "South Australia", "Western Australia", "Tasmania", "Northern Territory", "Australian Capital Territory",
    // India (major states)
    "Andhra Pradesh", "Gujarat", "Karnataka", "Kerala", "Maharashtra", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Delhi",
    // Other
    "Singapore", "Hong Kong", "Dubai", "Johannesburg", "Nairobi", "Accra", "Cape Town"
  ].sort();

  const truncateMessage = (message: string, maxLength: number = 200) => {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + "...";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading devotionals...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-journey-bg via-background to-journey-card">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3">Step Devotionals</h1>
          <p className="text-muted-foreground text-lg">
            Daily & Weekly Guided Devotionals with Bible Topics, Practice Tasks, and Accountability
          </p>
        </div>

        {/* Main Navigation Tabs */}
        <Tabs value={activeSection} onValueChange={(v: any) => setActiveSection(v)} className="mb-8">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="devotionals">Devotionals</TabsTrigger>
            <TabsTrigger value="topics">Bible Topics</TabsTrigger>
            <TabsTrigger value="practice">Practice</TabsTrigger>
            <TabsTrigger value="accountability">Accountability</TabsTrigger>
          </TabsList>

          {/* Devotionals Section */}
          <TabsContent value="devotionals">
            <div className="space-y-6">
              {/* Filters */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Filter by State (Worldwide)
                  </label>
                  <Popover open={openState} onOpenChange={setOpenState}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={openState}
                        className="w-full justify-between"
                      >
                        {selectedState === "all" || selectedState === "All States" ? "All States" : selectedState}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full p-0">
                      <Command>
                        <CommandInput placeholder="Search state or region..." />
                        <CommandList>
                          <CommandEmpty>No state found.</CommandEmpty>
                          <CommandGroup>
                            <CommandItem
                              value="all"
                              onSelect={() => {
                                setSelectedState("all");
                                setOpenState(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  selectedState === "all" || selectedState === "All States" ? "opacity-100" : "opacity-0"
                                )}
                              />
                              All States
                            </CommandItem>
                            {worldwideStates.filter(s => s !== "All States").map((state) => (
                              <CommandItem
                                key={state}
                                value={state}
                                onSelect={(currentValue) => {
                                  setSelectedState(currentValue === selectedState ? "all" : currentValue);
                                  setOpenState(false);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    selectedState === state ? "opacity-100" : "opacity-0"
                                  )}
                                />
                                {state}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Filter by Topic
                  </label>
                  <Popover open={openTopic} onOpenChange={setOpenTopic}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={openTopic}
                        className="w-full justify-between"
                      >
                        {selectedTopic === "all" ? "All Topics" : selectedTopic}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full p-0">
                      <Command>
                        <CommandInput placeholder="Search topic..." />
                        <CommandList>
                          <CommandEmpty>No topic found.</CommandEmpty>
                          <CommandGroup>
                            <CommandItem
                              value="all"
                              onSelect={() => {
                                setSelectedTopic("all");
                                setOpenTopic(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  selectedTopic === "all" ? "opacity-100" : "opacity-0"
                                )}
                              />
                              All Topics
                            </CommandItem>
                            {topics.map((topic) => (
                              <CommandItem
                                key={topic}
                                value={topic}
                                onSelect={(currentValue) => {
                                  setSelectedTopic(currentValue === selectedTopic ? "all" : currentValue);
                                  setOpenTopic(false);
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    selectedTopic === topic ? "opacity-100" : "opacity-0"
                                  )}
                                />
                                {topic}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Daily/Weekly Tabs */}
              <Tabs value={activeType} onValueChange={(v) => setActiveType(v as "daily" | "weekly")}>
                <TabsList className="grid w-full max-w-md grid-cols-2">
                  <TabsTrigger value="daily">Daily Devotionals</TabsTrigger>
                  <TabsTrigger value="weekly">Weekly Devotionals</TabsTrigger>
                </TabsList>

                <TabsContent value="daily" className="mt-6">
                  <p className="text-sm text-muted-foreground mb-4">
                    Daily devotionals covering every day through December 31, 2025
                  </p>
                  <DevotionalGrid devotionals={filteredDevotionals} navigate={navigate} truncateMessage={truncateMessage} />
                </TabsContent>

                <TabsContent value="weekly" className="mt-6">
                  <p className="text-sm text-muted-foreground mb-4">
                    Weekly devotionals with week ranges through December 31, 2025
                  </p>
                  <DevotionalGrid devotionals={filteredDevotionals} navigate={navigate} truncateMessage={truncateMessage} />
                </TabsContent>
              </Tabs>
            </div>
          </TabsContent>

          {/* Bible Topics Section */}
          <TabsContent value="topics">
            <BibleTopicFilter />
          </TabsContent>

          {/* Practice Section */}
          <TabsContent value="practice">
            <div className="space-y-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Do Unto Others - Practice Tasks</h2>
                <p className="text-muted-foreground">
                  Apply biblical teachings through practical action steps organized by topic
                </p>
              </div>
              
              {/* Show practice for selected topic or general message */}
              {selectedTopic && selectedTopic !== "all" ? (
                <PracticeSection topicName={selectedTopic} />
              ) : (
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-center text-muted-foreground">
                      Select a topic from the "Filter by Topic" in the Devotionals section or Bible Topics to see practice tasks
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Accountability Section */}
          <TabsContent value="accountability">
            <div className="space-y-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Accountability Partnerships</h2>
                <p className="text-muted-foreground">
                  Find partners to encourage each other, share progress, and grow together in faith
                </p>
              </div>
              
              <AccountabilityPartner topicId={selectedTopic !== "all" ? selectedTopic : undefined} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const DevotionalGrid = ({ 
  devotionals, 
  navigate, 
  truncateMessage 
}: { 
  devotionals: Devotional[]; 
  navigate: any; 
  truncateMessage: (msg: string, len?: number) => string;
}) => {
  if (devotionals.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">No devotionals found for the selected filters.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {devotionals.map((devotional) => (
        <Card key={devotional.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                {new Date(devotional.date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </div>
              <div className="flex gap-2">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  {devotional.topic}
                </span>
                <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                  {devotional.state}
                </span>
              </div>
            </div>
            <CardTitle className="text-xl">{devotional.title}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-2">
              <BookOpen className="w-4 h-4" />
              {devotional.bible_verse}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              {truncateMessage(devotional.message)}
            </p>
            <Button 
              onClick={() => navigate(`/step-devotionals/${devotional.id}`)}
              variant="outline" 
              className="w-full"
            >
              Read More
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StepDevotionals;
