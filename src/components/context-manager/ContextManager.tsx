import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Layers, Database } from 'lucide-react';
import { GlobalRulesTab } from './GlobalRulesTab';
import { PlatformRulesTab } from './PlatformRulesTab';
import { ContentBankTab } from './ContentBankTab';

export function ContextManager() {
  const [activeTab, setActiveTab] = useState('global-rules');

  return (
    <Card className="w-full border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="border-b border-border/50 pb-4">
        <CardTitle className="text-xl font-semibold text-foreground">
          Context Manager
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Layered Memory System - Manage global rules, platform-specific rules, and content bank
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger 
              value="global-rules" 
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:text-foreground"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">Global Rules</span>
            </TabsTrigger>
            <TabsTrigger 
              value="platform-rules"
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:text-foreground"
            >
              <Layers className="h-4 w-4" />
              <span className="hidden sm:inline">Platform Rules</span>
            </TabsTrigger>
            <TabsTrigger 
              value="content-bank"
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:text-foreground"
            >
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Content Bank</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global-rules" className="mt-6">
            <GlobalRulesTab />
          </TabsContent>

          <TabsContent value="platform-rules" className="mt-6">
            <PlatformRulesTab />
          </TabsContent>

          <TabsContent value="content-bank" className="mt-6">
            <ContentBankTab />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
