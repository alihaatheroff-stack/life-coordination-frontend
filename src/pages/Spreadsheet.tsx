import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ArrowLeft, Save, Users, Plus, Trash } from "lucide-react";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";

export default function Spreadsheet() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { title, setTitle, cells, saving, persistSpreadsheet, updateCell } = useSpreadsheet(id);

  const rows = 20;
  const cols = 10;

  const getColumnLabel = (col: number) => {
    return String.fromCharCode(65 + col);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <Button variant="ghost" size="icon" onClick={() => navigate("/drive")}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="max-w-md font-semibold border-0 focus-visible:ring-0"
              />
              {saving && <span className="text-sm text-muted-foreground">Saving...</span>}
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => void persistSpreadsheet(true)}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="icon">
                <Users className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-auto p-4">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="border bg-muted w-12 h-8"></th>
              {Array.from({ length: cols }).map((_, col) => (
                <th key={col} className="border bg-muted px-2 py-1 text-sm font-medium min-w-[100px]">
                  {getColumnLabel(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, row) => (
              <tr key={row}>
                <td className="border bg-muted px-2 py-1 text-sm font-medium text-center">
                  {row + 1}
                </td>
                {Array.from({ length: cols }).map((_, col) => {
                  const key = `${row}-${col}`;
                  return (
                    <td key={col} className="border p-0">
                      <Input
                        value={cells[key]?.value || ""}
                        onChange={(e) => updateCell(row, col, e.target.value)}
                        className="border-0 rounded-none h-8 focus-visible:ring-1"
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
