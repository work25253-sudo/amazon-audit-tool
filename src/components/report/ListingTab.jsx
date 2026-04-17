import { FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ListingTab({ report }) {
  return (
    <div className="mt-6 space-y-4">
      <div className="rounded-2xl border bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
          <FileText className="h-4 w-4" /> Current title
        </div>

        <div className="mt-3 text-sm leading-7 text-slate-700">
          {report.currentListing?.title || "No matching ASIN found in title sheet."}
        </div>

        {report.currentListing?.title && (
          <div className="mt-3 text-xs text-slate-500">
            Character count: {report.currentListing.title.length}
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(report.currentListing?.bullets || []).map((bullet, idx) => (
          <Card key={idx} className="rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Bullet {idx + 1}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-slate-700">{bullet}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}