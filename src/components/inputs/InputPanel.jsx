import { Sparkles, Upload, RefreshCw, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import FileInputCard from "./FileInputCard";
import { REQUIRED_FILES } from "@/lib/constants";

export default function InputPanel({
  brandName,
  setBrandName,
  auditAsin,
  setAuditAsin,
  fileState,
  handleFile,
  apiKey,
  setApiKey,
  model,
  setModel,
  error,
  processFiles,
  generateDraft,
  readiness,
  processing,
  draftLoading,
  report,
}) {
  return (
    <Card className="rounded-3xl shadow-sm">
      <CardHeader>
        <CardTitle>Inputs</CardTitle>
        <CardDescription>Brand, audit ASIN, source files, and AI settings.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Brand Name</Label>
            <Input
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="OakTen"
              className="rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label>Audit ASIN</Label>
            <Input
              value={auditAsin}
              onChange={(e) => setAuditAsin(e.target.value.toUpperCase())}
              placeholder="B0DD2XC38R"
              className="rounded-xl uppercase"
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-3">
          {REQUIRED_FILES.map((item) => (
            <FileInputCard
              key={item.key}
              item={item}
              file={fileState[item.key]}
              onChange={handleFile}
            />
          ))}
        </div>

        <Separator />

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <Sparkles className="h-4 w-4" /> AI generation settings
          </div>

          <div className="space-y-2">
            <Label>OpenAI API key</Label>
            <Input
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              type="password"
              placeholder="sk-..."
              className="rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label>Model</Label>
            <Input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="rounded-xl"
            />
          </div>
        </div>

        {error && (
          <Alert className="rounded-2xl border-red-200 bg-red-50 text-red-900">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex flex-wrap gap-3">
          <Button onClick={processFiles} disabled={!readiness.ready || processing} className="rounded-2xl">
            {processing ? (
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Upload className="mr-2 h-4 w-4" />
            )}
            Process
          </Button>

          <Button
            variant="secondary"
            onClick={generateDraft}
            disabled={!report || draftLoading}
            className="rounded-2xl"
          >
            {draftLoading ? (
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate AI Draft
          </Button>
        </div>

        <div className="rounded-2xl bg-slate-100 p-3 text-sm text-slate-600">
          {readiness.uploadedCount}/{REQUIRED_FILES.length} required files loaded.
        </div>
      </CardContent>
    </Card>
  );
}