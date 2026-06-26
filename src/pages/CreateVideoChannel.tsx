import { useNavigate, Link } from "react-router-dom";
import { useCreateVideoChannel } from "@/hooks/useCreateVideoChannel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tv, Play, Menu, Bell, Search } from "lucide-react";

const CreateVideoChannel = () => {
  const navigate = useNavigate();
  const {
    loading,
    formData,
    setFormData,
    searchQuery,
    setSearchQuery,
    handleSubmit,
    handleSearch,
  } = useCreateVideoChannel();

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header Bar */}
      <div className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left - Logo */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
            <Link to="/videos" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center">
                <Play className="h-4 w-4 text-white fill-white" />
              </div>
              <span className="text-xl font-bold hidden sm:block">JesusTV</span>
            </Link>
          </div>

          {/* Center - Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4">
            <div className="flex">
              <Input
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-r-none border-r-0"
              />
              <Button type="submit" variant="secondary" className="rounded-l-none px-6">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Right - Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Tv className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Create Your Channel</h1>
            <p className="text-muted-foreground">Start sharing your videos with the community</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label>Channel Name *</Label>
              <Input
                required
                placeholder="e.g., My Awesome Channel"
                value={formData.channelName}
                onChange={(e) => setFormData({ ...formData, channelName: e.target.value })}
                maxLength={50}
              />
              <p className="text-sm text-muted-foreground mt-1">This is your channel's display name</p>
            </div>

            <div>
              <Label>Handle *</Label>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">@</span>
                <Input
                  required
                  placeholder="channel_handle"
                  value={formData.handle}
                  onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                  pattern="[a-zA-Z0-9_]+"
                  maxLength={30}
                  className="flex-1"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-1">Unique identifier (letters, numbers, and underscores only)</p>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                placeholder="Tell viewers about your channel..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                maxLength={500}
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? "Creating..." : "Create Channel"}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate("/videos")}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CreateVideoChannel;
