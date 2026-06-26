import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Settings2, Cpu, Mail, CreditCard, Shield, ToggleLeft } from "lucide-react";

const Settings = () => {
  const settingsCategories = [
    {
      icon: Settings2,
      title: "General Settings",
      description: "Platform name, contact info, and basic configuration",
      path: "/admin/settings/general",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cpu,
      title: "AI Configuration",
      description: "Configure AI providers including DeepSeek API",
      path: "/admin/settings/ai",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Mail,
      title: "Email Settings",
      description: "SMTP configuration and email templates",
      path: "/admin/settings/email",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: CreditCard,
      title: "Payment Settings",
      description: "Payment gateway and transaction configuration",
      path: "/admin/settings/payment",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Security Settings",
      description: "Password policies, 2FA, and security rules",
      path: "/admin/settings/security",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: ToggleLeft,
      title: "Feature Toggles",
      description: "Enable or disable platform features",
      path: "/admin/settings/features",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">System Settings</h1>
          <p className="text-muted-foreground">
            Configure platform settings and integrations
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {settingsCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Link key={category.path} to={category.path}>
                <Card className="hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer h-full">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-2`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      Configure
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Settings;
