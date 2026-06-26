import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, PenSquare, Eye, Heart, MessageSquare } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { formatDistanceToNow } from "date-fns";
import { useArticles } from "@/hooks/useArticles";

export default function Articles() {
  const navigate = useNavigate();
  const {
    loading,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    filteredArticles,
  } = useArticles();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Articles & Blog</h1>
          <Button onClick={() => navigate("/articles/new")}>
            <PenSquare className="w-4 h-4 mr-2" />
            Write Article
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All Articles</TabsTrigger>
            <TabsTrigger value="my">My Articles</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search articles by title, content, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">Loading articles...</div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {activeTab === "my" 
              ? "You haven't written any articles yet. Start writing!"
              : "No articles found"}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map(article => (
              <Card 
                key={article.id} 
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(`/articles/${article.slug}`)}
              >
                {article.cover_image_url && (
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={article.cover_image_url} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg line-clamp-2 mb-2">
                      {article.title}
                    </h3>
                    {article.excerpt && (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    )}
                  </div>

                  {article.tags && article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {article.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {article.view_count}
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {article.like_count}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {article.comment_count}
                      </div>
                    </div>
                    {article.reading_time_minutes && (
                      <span>{article.reading_time_minutes} min read</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{article.profile?.email || "Anonymous"}</span>
                    <span>
                      {article.published_at 
                        ? formatDistanceToNow(new Date(article.published_at), { addSuffix: true })
                        : formatDistanceToNow(new Date(article.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
