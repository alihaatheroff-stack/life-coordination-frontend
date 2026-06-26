import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, FileText, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Security = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Security & Audit Logs</h1>
          <p className="text-muted-foreground">Monitor security and system activity</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <FileText className="h-8 w-8 mb-2 text-blue-500" />
              <CardTitle>Audit Logs</CardTitle>
              <CardDescription>View all administrative actions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Logs</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <Shield className="h-8 w-8 mb-2 text-green-500" />
              <CardTitle>Security Dashboard</CardTitle>
              <CardDescription>Monitor security events</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Dashboard</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <AlertTriangle className="h-8 w-8 mb-2 text-red-500" />
              <CardTitle>Security Alerts</CardTitle>
              <CardDescription>Active security warnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">No active alerts</p>
                <Button variant="outline" className="w-full">View All</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Security;
