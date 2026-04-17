import { CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";

export default function PromptTab({ report }) {
  return (
    <div className="mt-6 space-y-4">
      <Alert className="rounded-2xl border-emerald-200 bg-emerald-50 text-emerald-900">
        <CheckCircle2 className="h-4 w-4" />
        <AlertDescription>
          This prompt is intentionally structured with product context, current copy, ranked keyword
          opportunities, and strict output rules so the model stays grounded and returns usable
          Amazon-ready copy.
        </AlertDescription>
      </Alert>

      <Textarea
        value={report.prompt}
        readOnly
        className="min-h-[420px] rounded-2xl bg-slate-50 font-mono text-xs leading-6"
      />
    </div>
  );
}