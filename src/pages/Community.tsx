import { useEffect, useState } from "react";
import { isAuthenticated, communityApi, normalizeCommunityPost } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";

interface Post {
  id: string;
  title: string;
  content: string;
  is_anonymous: boolean;
  doctrine: string | null;
  created_at: string;
}

const Community = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const { data } = await communityApi.getFeed();
      const items = Array.isArray(data) ? data : (data?.items ?? []);
      setPosts(items.map((p: Record<string, unknown>) => normalizeCommunityPost(p)));
    } catch {
      setPosts([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated()) {
      toast.error("Please sign in first");
      navigate("/auth");
      return;
    }

    setLoading(true);
    try {
      await communityApi.createStory({ title, content, isAnonymous });
      toast.success("Post created!");
      setTitle("");
      setContent("");
      setIsAnonymous(false);
      setShowForm(false);
      loadPosts();
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      <div className="border-b bg-card">
        <div className="container mx-auto flex items-center justify-end px-4 py-4">
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "New Post"}
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Community Forum</h1>

        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create a Post</CardTitle>
              <CardDescription>Share your thoughts with the community</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What's on your mind?"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Share your story, ask a question, or offer encouragement..."
                    rows={6}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="anonymous"
                    checked={isAnonymous}
                    onCheckedChange={setIsAnonymous}
                  />
                  <Label htmlFor="anonymous">Post anonymously</Label>
                </div>
                <Button type="submit" disabled={loading}>
                  {loading ? "Posting..." : "Create Post"}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {posts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
              </CardContent>
            </Card>
          ) : (
            posts.map((post) => (
              <Card key={post.id}>
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                  <CardDescription>
                    Posted {new Date(post.created_at).toLocaleDateString()}
                    {post.is_anonymous && " • Anonymous"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap">{post.content}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
    </PageLayout>
  );
};

export default Community;
