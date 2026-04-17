import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, BarChart3, Sparkles } from "lucide-react";

export default function RequirementNotes() {
  return (
    <Card className="rounded-3xl shadow-sm">
      <CardHeader>
        <CardTitle>How this solves the business requirement</CardTitle>
        <CardDescription>Implementation notes for reviewers.</CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Search className="h-4 w-4" /> Data parsing
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            The tool accepts real CSV and XLSX uploads, detects the audit ASIN, reads the current
            title and bullets, and parses Cerebro keyword rows plus competitor ASIN columns.
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <BarChart3 className="h-4 w-4" /> Opportunity logic
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Keywords are prioritized using search volume, ranking coverage, competitor advantage,
            and title density to surface the best SEO opportunities for the listing rewrite.
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Sparkles className="h-4 w-4" /> AI draft generation
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            The prompt is constrained, grounded in uploaded data, and forces JSON output so the
            generated title and bullets are easier to review, validate, and reuse.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}