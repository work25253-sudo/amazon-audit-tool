import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MetricCard from "./MetricCard";
import KeywordsTab from "./KeywordsTab";
import ListingTab from "./ListingTab";
import PromptTab from "./PromptTab";
import DraftTab from "./DraftTab";

export default function ReportPanel({ report, aiDraft, brandName, auditAsin }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Brand" value={report?.context.brand || brandName || "—"} />
        <MetricCard label="Audit ASIN" value={auditAsin || "—"} />
        <MetricCard
          label="Keyword opportunities"
          value={report?.keywordOps?.length ? String(report.keywordOps.length) : "—"}
        />
        <MetricCard
          label="Competitor ASINs detected"
          value={report?.competitorAsins?.length ? String(report.competitorAsins.length) : "—"}
        />
      </div>

      <Card className="rounded-3xl shadow-sm">
        <CardHeader>
          <CardTitle>Output report</CardTitle>
          <CardDescription>
            Keyword opportunity analysis, current listing copy, AI prompt, and generated first draft.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {!report ? (
            <div className="rounded-2xl border border-dashed bg-slate-50 p-10 text-center text-sm text-slate-500">
              Upload the four required files and click{" "}
              <span className="font-medium text-slate-800">Process</span> to build the report.
            </div>
          ) : (
            <Tabs defaultValue="keywords" className="w-full">
              <TabsList className="grid w-full grid-cols-4 rounded-2xl">
                <TabsTrigger value="keywords">Keywords</TabsTrigger>
                <TabsTrigger value="listing">Current Listing</TabsTrigger>
                <TabsTrigger value="prompt">AI Prompt</TabsTrigger>
                <TabsTrigger value="draft">AI Draft</TabsTrigger>
              </TabsList>

              <TabsContent value="keywords">
                <KeywordsTab report={report} />
              </TabsContent>

              <TabsContent value="listing">
                <ListingTab report={report} />
              </TabsContent>

              <TabsContent value="prompt">
                <PromptTab report={report} />
              </TabsContent>

              <TabsContent value="draft">
                <DraftTab aiDraft={aiDraft} />
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  );
}