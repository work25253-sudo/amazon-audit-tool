import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function FileInputCard({ item, file, onChange }) {
  return (
    <div className="rounded-2xl border bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-medium text-slate-900">{item.label}</div>
          <div className="text-xs text-slate-500">CSV or Excel file expected depending on source</div>
        </div>
        {file ? (
          <Badge className="rounded-full">Loaded</Badge>
        ) : (
          <Badge variant="secondary" className="rounded-full">
            Pending
          </Badge>
        )}
      </div>

      <Input
        className="mt-3 rounded-xl bg-white"
        type="file"
        accept=".csv,.xlsx,.xls"
        onChange={(e) => onChange(item.key, e.target.files?.[0])}
      />

      {file && <div className="mt-2 text-xs text-slate-600">{file.name}</div>}
    </div>
  );
}