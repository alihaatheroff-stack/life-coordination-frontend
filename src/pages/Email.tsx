import { Mail, Inbox, Send, Star, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageLayout } from "@/components/layout/PageLayout";

const Email = () => {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-64 space-y-2">
            <Button className="w-full justify-start gap-2">
              <Plus className="h-4 w-4" />
              Compose
            </Button>
            
            <div className="space-y-1 pt-4">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Inbox className="h-4 w-4" />
                Inbox
                <Badge variant="secondary" className="ml-auto">12</Badge>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Star className="h-4 w-4" />
                Starred
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Send className="h-4 w-4" />
                Sent
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Trash2 className="h-4 w-4" />
                Trash
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">Inbox</h1>
              <Input
                placeholder="Search emails..."
                className="max-w-sm"
              />
            </div>

            <div className="space-y-2">
              {[
                { from: "John Doe", subject: "Project Update", preview: "Here's the latest update on the project...", time: "10:30 AM", unread: true },
                { from: "Jane Smith", subject: "Meeting Tomorrow", preview: "Don't forget about our meeting tomorrow at...", time: "9:15 AM", unread: true },
                { from: "Team Notifications", subject: "Weekly Report", preview: "Your weekly report is ready for review...", time: "Yesterday", unread: false },
                { from: "Support Team", subject: "Your ticket has been resolved", preview: "We're happy to inform you that your ticket...", time: "2 days ago", unread: false },
              ].map((email, i) => (
                <Card
                  key={i}
                  className={`p-4 cursor-pointer hover:shadow-lg transition-all ${
                    email.unread ? "bg-accent/50" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="bg-primary/10 rounded-full p-2 mt-1">
                        <Mail className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-semibold truncate ${email.unread ? "text-foreground" : "text-muted-foreground"}`}>
                            {email.from}
                          </span>
                          {email.unread && (
                            <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                          )}
                        </div>
                        <p className={`font-medium mb-1 truncate ${email.unread ? "text-foreground" : "text-muted-foreground"}`}>
                          {email.subject}
                        </p>
                        <p className="text-sm text-muted-foreground truncate">
                          {email.preview}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                      {email.time}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Email;
