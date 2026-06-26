import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const Professionals = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Professional Verification</h1>
          <p className="text-muted-foreground">Verify and manage professional service providers</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <ShieldCheck className="h-8 w-8 mb-2 text-blue-500" />
              <CardTitle>PSP Verification</CardTitle>
              <CardDescription>Review professional service provider applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Pending applications: 0</p>
                <Button variant="outline" className="w-full">View Applications</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all">
            <CardHeader>
              <GraduationCap className="h-8 w-8 mb-2 text-purple-500" />
              <CardTitle>Instructor Verification</CardTitle>
              <CardDescription>Review instructor applications and credentials</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Pending applications: 0</p>
                <Button variant="outline" className="w-full">View Applications</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Professionals;
