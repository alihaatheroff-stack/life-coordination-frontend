import { PageLayout } from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, Sparkles, Video, Users, Briefcase, Calendar, Book, Calculator, MapPin } from "lucide-react";
import { useSearch } from "@/hooks/useSearch";

export default function Search() {
  const {
    query,
    setQuery,
    searchTypes,
    isSearching,
    activeTab,
    setActiveTab,
    results,
    handleSearch,
    handleKeyPress,
  } = useSearch();

  // Display search context badge if types are specified
  const getSearchContextDisplay = () => {
    if (!searchTypes) return null;
    const types = searchTypes.split(',');
    const typeLabels: Record<string, string> = {
      calculator: "Calculator",
      encyclopedia: "Encyclopedia", 
      business: "Business/Company",
      features: "All Features",
      platforms: "All Platforms",
      "note-sync": "Note-Sync",
      "calendar-sync": "Calendar-Sync",
      "messenger-sync": "Messenger-Sync",
      "notifications-sync": "Notifications-Sync"
    };
    
    return (
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="text-sm text-muted-foreground">Searching in:</span>
        {types.map(type => (
          <Badge key={type} variant="secondary">
            {typeLabels[type] || type}
          </Badge>
        ))}
      </div>
    );
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Search Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Universal Search
            </h1>
            <p className="text-muted-foreground">
              Search across videos, people, services, events, and get AI-powered answers
            </p>
          </div>

          {/* Search Input */}
          <div className="mb-8">
            {getSearchContextDisplay()}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Ask a question or search for content..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Button 
                onClick={() => handleSearch()} 
                disabled={isSearching}
                size="lg"
                className="px-8"
              >
                {isSearching ? "Searching..." : "Search"}
              </Button>
            </div>
          </div>

          {/* Search Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-7 mb-8">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="answers">
                <Sparkles className="h-4 w-4 mr-2" />
                Answers
              </TabsTrigger>
              <TabsTrigger value="videos">
                <Video className="h-4 w-4 mr-2" />
                Videos
              </TabsTrigger>
              <TabsTrigger value="people">
                <Users className="h-4 w-4 mr-2" />
                People
              </TabsTrigger>
              <TabsTrigger value="services">
                <Briefcase className="h-4 w-4 mr-2" />
                Services
              </TabsTrigger>
              <TabsTrigger value="events">
                <Calendar className="h-4 w-4 mr-2" />
                Events
              </TabsTrigger>
              <TabsTrigger value="posts">
                <Book className="h-4 w-4 mr-2" />
                Posts
              </TabsTrigger>
            </TabsList>

            {/* AI Answers Tab */}
            <TabsContent value="answers" className="space-y-4">
              {results.aiAnswer && (
                <Card className="border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <CardTitle>AI Answer</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      {results.aiAnswer}
                    </div>
                  </CardContent>
                </Card>
              )}
              {!results.aiAnswer && query && !isSearching && (
                <div className="text-center py-12 text-muted-foreground">
                  No AI answer available. Try searching for math problems, definitions, or questions.
                </div>
              )}
            </TabsContent>

            {/* All Results Tab */}
            <TabsContent value="all" className="space-y-8">
              {results.aiAnswer && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    AI Answer
                  </h2>
                  <Card className="border-primary/20">
                    <CardContent className="pt-6">
                      <div className="prose prose-sm max-w-none">
                        {results.aiAnswer}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {results.videos.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    Videos ({results.videos.length})
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {results.videos.map((video: any) => (
                      <Card key={video.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader>
                          <CardTitle className="line-clamp-2">{video.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{video.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-2 flex-wrap">
                            <Badge variant="secondary">{video.view_count || 0} views</Badge>
                            <Badge variant="secondary">{video.like_count || 0} likes</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {results.people.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    People ({results.people.length})
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {results.people.map((person: any) => (
                      <Card key={person.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader>
                          <CardTitle>{person.full_name || person.email}</CardTitle>
                          <CardDescription>{person.bio || 'No bio available'}</CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {results.services.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Services ({results.services.length})
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {results.services.map((service: any) => (
                      <Card key={service.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader>
                          <CardTitle>{service.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{service.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Badge>{service.category}</Badge>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {results.events.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Events ({results.events.length})
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {results.events.map((event: any) => (
                      <Card key={event.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader>
                          <CardTitle>{event.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {results.posts.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Book className="h-5 w-5" />
                    Posts ({results.posts.length})
                  </h2>
                  <div className="grid gap-4">
                    {results.posts.map((post: any) => (
                      <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader>
                          <CardTitle>{post.title}</CardTitle>
                          <CardDescription className="line-clamp-3">{post.content}</CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {!isSearching && query && Object.values(results).every(r => !r || (Array.isArray(r) && r.length === 0)) && (
                <div className="text-center py-12 text-muted-foreground">
                  <SearchIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No results found for "{query}"</p>
                  <p className="text-sm mt-2">Try different keywords or search across specific categories</p>
                </div>
              )}
            </TabsContent>

            {/* Individual category tabs */}
            <TabsContent value="videos">
              {results.videos.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {results.videos.map((video: any) => (
                    <Card key={video.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <CardTitle className="line-clamp-2">{video.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{video.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex gap-2 flex-wrap">
                          <Badge variant="secondary">{video.view_count || 0} views</Badge>
                          <Badge variant="secondary">{video.like_count || 0} likes</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  {query ? "No videos found" : "Enter a search query to find videos"}
                </div>
              )}
            </TabsContent>

            <TabsContent value="people">
              {results.people.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {results.people.map((person: any) => (
                    <Card key={person.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <CardTitle>{person.full_name || person.email}</CardTitle>
                        <CardDescription>{person.bio || 'No bio available'}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  {query ? "No people found" : "Enter a search query to find people"}
                </div>
              )}
            </TabsContent>

            <TabsContent value="services">
              {results.services.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {results.services.map((service: any) => (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <CardTitle>{service.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{service.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Badge>{service.category}</Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  {query ? "No services found" : "Enter a search query to find services"}
                </div>
              )}
            </TabsContent>

            <TabsContent value="events">
              {results.events.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {results.events.map((event: any) => (
                    <Card key={event.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <CardTitle>{event.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {event.location}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  {query ? "No events found" : "Enter a search query to find events"}
                </div>
              )}
            </TabsContent>

            <TabsContent value="posts">
              {results.posts.length > 0 ? (
                <div className="grid gap-4">
                  {results.posts.map((post: any) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <CardTitle>{post.title}</CardTitle>
                        <CardDescription className="line-clamp-3">{post.content}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  {query ? "No posts found" : "Enter a search query to find posts"}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Quick Search Suggestions */}
          {!query && (
            <div className="mt-12">
              <h3 className="text-lg font-semibold mb-4">Try searching for:</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => setQuery("What is the meaning of life?")}>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Ask a question
                </Button>
                <Button variant="outline" onClick={() => setQuery("solve 2x + 5 = 15")}>
                  <Calculator className="h-4 w-4 mr-2" />
                  Math problem
                </Button>
                <Button variant="outline" onClick={() => setQuery("John 3:16")}>
                  <Book className="h-4 w-4 mr-2" />
                  Bible verse
                </Button>
                <Button variant="outline" onClick={() => setQuery("videos")}>
                  <Video className="h-4 w-4 mr-2" />
                  Videos
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
