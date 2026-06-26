import { DashboardLayout } from '@/components/orchestration/DashboardLayout';
import { useContentBankSearch } from '@/hooks/useMemoryLayers';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  RefreshCw, 
  Loader2, 
  Database,
  Gem,
  FileText,
  Globe
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';

function getSourceIcon(source: string) {
  switch (source.toLowerCase()) {
    case 'wix':
      return <Globe className="h-4 w-4" />;
    case 'docs':
      return <FileText className="h-4 w-4" />;
    default:
      return <Database className="h-4 w-4" />;
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case 'normalized':
      return 'bg-green-500/10 text-green-500 border-green-500/20';
    case 'raw':
      return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    case 'archived':
      return 'bg-muted text-muted-foreground border-muted';
    default:
      return 'bg-muted text-muted-foreground';
  }
}

export default function ContentBankPage() {
  const { 
    data, 
    loading, 
    searchQuery, 
    setSearchQuery, 
    refetch,
    updateStatus 
  } = useContentBankSearch();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Gem className="h-6 w-6 text-primary" />
              Content Bank
            </h2>
            <p className="text-muted-foreground mt-1">
              Find past gems and manage your content library
            </p>
          </div>
          <Button variant="outline" onClick={refetch}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Search Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Find Past Gems... Search by content or source"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Database className="h-4 w-4" />
                <span>{data.length} entries</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Content Library</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : data.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-border rounded-lg">
                <Gem className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <p className="text-muted-foreground">
                  {searchQuery ? 'No gems found matching your search' : 'No content in the bank yet'}
                </p>
                <p className="text-sm text-muted-foreground/70 mt-1">
                  {searchQuery ? 'Try a different search term' : 'Content will appear here once added'}
                </p>
              </div>
            ) : (
              <div className="border border-border rounded-lg overflow-hidden">
                <ScrollArea className="h-[500px]">
                  <Table>
                    <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm z-10">
                      <TableRow>
                        <TableHead className="w-[140px]">ID</TableHead>
                        <TableHead className="w-[120px]">Source</TableHead>
                        <TableHead>Content Preview</TableHead>
                        <TableHead className="w-[140px]">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.map((item) => (
                        <TableRow key={item.content_id} className="group hover:bg-muted/30">
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {item.content_id.slice(0, 8)}...
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getSourceIcon(item.source)}
                              <Badge variant="outline" className="font-normal capitalize">
                                {item.source}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell className="max-w-[400px]">
                            <p className="text-sm truncate" title={item.normalized_text}>
                              {item.normalized_text}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={item.status}
                              onValueChange={(value: 'raw' | 'normalized' | 'archived') => 
                                updateStatus(item.content_id, value)
                              }
                            >
                              <SelectTrigger className={`w-[120px] h-8 text-xs border ${getStatusColor(item.status)}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="raw">Raw</SelectItem>
                                <SelectItem value="normalized">Normalized</SelectItem>
                                <SelectItem value="archived">Archived</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
