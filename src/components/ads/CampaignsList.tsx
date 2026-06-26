import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, MousePointer, MoreVertical, Pause, Play, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CampaignsListProps {
  status: "active" | "draft" | "completed";
}

export const CampaignsList = ({ status }: CampaignsListProps) => {
  // This would fetch from your database
  const campaigns: any[] = [];

  if (campaigns.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">
              No {status} campaigns yet
            </h3>
            <p className="text-muted-foreground mb-4">
              {status === "active" && "Create your first campaign to start reaching customers"}
              {status === "draft" && "Saved drafts will appear here"}
              {status === "completed" && "Finished campaigns will be listed here"}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {campaigns.map((campaign) => (
        <Card key={campaign.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle>{campaign.name}</CardTitle>
                  <Badge variant={status === "active" ? "default" : "secondary"}>
                    {status}
                  </Badge>
                </div>
                <CardDescription>{campaign.description}</CardDescription>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Play className="mr-2 h-4 w-4" />
                    Resume
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Pause className="mr-2 h-4 w-4" />
                    Pause
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Eye className="h-4 w-4" />
                  Impressions
                </div>
                <div className="text-2xl font-bold">{campaign.impressions || 0}</div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <MousePointer className="h-4 w-4" />
                  Clicks
                </div>
                <div className="text-2xl font-bold">{campaign.clicks || 0}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">CTR</div>
                <div className="text-2xl font-bold">{campaign.ctr || 0}%</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Spent</div>
                <div className="text-2xl font-bold">${campaign.spent || 0}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
