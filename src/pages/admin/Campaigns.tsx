import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Campaigns = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Campaign Management</h1>
          <p className="text-muted-foreground">Manage advertising and donation campaigns</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <Megaphone className="h-8 w-8 mb-2 text-orange-500" />
              <CardTitle>Ad Campaigns</CardTitle>
              <CardDescription>Review and manage advertising campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Active campaigns: 0</p>
                <p className="text-sm text-muted-foreground">Pending review: 0</p>
                <Button variant="outline" className="w-full">View Campaigns</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <Heart className="h-8 w-8 mb-2 text-pink-500" />
              <CardTitle>Donation Campaigns</CardTitle>
              <CardDescription>Verify and manage donation campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Active campaigns: 0</p>
                <p className="text-sm text-muted-foreground">Total raised: $0</p>
                <Button variant="outline" className="w-full">View Campaigns</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Campaigns;
