import { useContentBank } from '@/hooks/useContextManager';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Loader2, Database } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';

export function ContentBankTab() {
  const { data, loading, refetch } = useContentBank();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Database className="h-4 w-4" />
          <span className="text-sm">{data.length} entries</span>
        </div>
        <Button variant="outline" size="sm" onClick={refetch}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-lg">
          <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No content in the bank yet.</p>
          <p className="text-sm mt-1">Content will appear here once added to the system.</p>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <ScrollArea className="h-[500px]">
            <Table>
              <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm">
                <TableRow>
                  <TableHead className="w-[200px]">Content ID</TableHead>
                  <TableHead className="w-[120px]">Source</TableHead>
                  <TableHead>Normalized Text</TableHead>
                  <TableHead className="w-[80px] text-center">Version</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((item) => (
                  <TableRow key={item.content_id} className="hover:bg-muted/30">
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {item.content_id.slice(0, 8)}...
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">
                        {item.source}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[400px]">
                      <p className="text-sm truncate" title={item.normalized_text}>
                        {item.normalized_text}
                      </p>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="text-xs">
                        v{item.version}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
