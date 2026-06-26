import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Video, MessageSquare, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";

const Content = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Content Moderation</h1>
          <p className="text-muted-foreground">Manage and moderate platform content</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <FileText className="h-8 w-8 mb-2 text-blue-500" />
              <CardTitle>Posts</CardTitle>
              <CardDescription>Moderate social posts and content</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Posts</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <Video className="h-8 w-8 mb-2 text-purple-500" />
              <CardTitle>Videos</CardTitle>
              <CardDescription>Review and manage video content</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Videos</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <MessageSquare className="h-8 w-8 mb-2 text-green-500" />
              <CardTitle>Comments</CardTitle>
              <CardDescription>Moderate comments and replies</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Comments</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <Flag className="h-8 w-8 mb-2 text-red-500" />
              <CardTitle>Reports</CardTitle>
              <CardDescription>Review reported content</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Reports</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Content;
