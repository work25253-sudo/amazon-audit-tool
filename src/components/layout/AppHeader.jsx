import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AppHeader({ onDemo }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-sm text-slate-600 shadow-sm">
          <Sparkles className="h-4 w-4" /> Amazon Listing Audit Tool
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
          Brand SEO audit + AI draft generator
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          Upload Jungle Scout exports, a Helium 10 Cerebro export, and your title/bullets sheet.
          The tool will surface keyword opportunities, show the current listing copy, and generate
          an AI-ready first draft for the title and top 5 bullets.
        </p>
      </div>

      <Button variant="outline" onClick={onDemo} className="rounded-2xl">
        Use demo values
      </Button>
    </div>
  );
}