import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import MetricCard from "./MetricCard";
import { cn } from "@/lib/utils";

export default function KeywordsTab({ report }) {
  return (
    <div className="mt-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Product" value={report.context.productName || "—"} />
        <MetricCard label="Category" value={report.context.category || "—"} />
        <MetricCard label="Price" value={report.context.price || "—"} />
        <MetricCard
          label="Rating / Reviews"
          value={`${report.context.rating || "—"} / ${report.context.reviews || "—"}`}
        />
      </div>

      <div className="overflow-hidden rounded-2xl border">
        <div className="grid grid-cols-[2.2fr_repeat(6,1fr)] gap-0 bg-slate-100 px-4 py-3 text-xs font-medium uppercase tracking-wide text-slate-600">
          <div>Keyword</div>
          <div>Search Vol.</div>
          <div>Your Rank</div>
          <div>Best Competitor</div>
          <div>Rank Gap</div>
          <div>Title Density</div>
          <div>Opportunity</div>
        </div>

        <ScrollArea className="h-[420px]">
          <div className="divide-y bg-white">
            {report.keywordOps.map((row, idx) => (
              <div
                key={`${row.keyword}-${idx}`}
                className="grid grid-cols-[2.2fr_repeat(6,1fr)] gap-0 px-4 py-3 text-sm"
              >
                <div className="pr-4 font-medium text-slate-900">{row.keyword}</div>
                <div>{row.searchVolume ?? "—"}</div>
                <div>{row.targetRank ?? "Not ranking"}</div>
                <div>
                  {row.bestCompetitorRank
                    ? `${row.bestCompetitorRank} (${row.bestCompetitorAsin})`
                    : "—"}
                </div>
                <div>{row.rankGap ?? (row.targetRank ? 0 : "Missing")}</div>
                <div>{row.titleDensity ?? "—"}</div>
                <div>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "rounded-full",
                      row.opportunityType === "Missing coverage" && "bg-red-100 text-red-800",
                      row.opportunityType === "Rank gap" && "bg-amber-100 text-amber-900",
                      row.opportunityType === "Low competition" && "bg-emerald-100 text-emerald-800"
                    )}
                  >
                    {row.opportunityType}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}