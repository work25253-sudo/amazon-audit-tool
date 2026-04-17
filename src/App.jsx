import { useMemo, useState } from "react";
import AppHeader from "@/components/layout/AppHeader";
import RequirementNotes from "@/components/layout/RequirementNotes";
import InputPanel from "@/components/inputs/InputPanel";
import ReportPanel from "@/components/report/ReportPanel";
import { REQUIRED_FILES } from "@/lib/constants";
import { parseFile } from "@/lib/fileParsers";
import {
  buildAIPrompt,
  buildCurrentListing,
  buildProductContext,
  computeKeywordOpportunities,
  extractCompetitorAsins,
  findListingRow,
} from "@/lib/auditHelpers";
import { generateWithOpenAI } from "@/lib/ai";

export default function App() {
  const [brandName, setBrandName] = useState("OakTen");
  const [auditAsin, setAuditAsin] = useState("B0DD2XC38R");
  const [fileState, setFileState] = useState({});
  const [parsed, setParsed] = useState({});
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("gpt-4.1-mini");
  const [draftLoading, setDraftLoading] = useState(false);
  const [aiDraft, setAiDraft] = useState(null);

  const readiness = useMemo(() => {
    const uploadedCount = REQUIRED_FILES.filter((f) => fileState[f.key]).length;
    return {
      uploadedCount,
      ready: uploadedCount === REQUIRED_FILES.length && brandName && auditAsin,
    };
  }, [fileState, brandName, auditAsin]);

  async function handleFile(kind, file) {
    setError("");
    setFileState((prev) => ({ ...prev, [kind]: file }));
  }

  async function processFiles() {
    setProcessing(true);
    setError("");
    setReport(null);
    setAiDraft(null);

    try {
      const loaded = {};

      for (const item of REQUIRED_FILES) {
        const file = fileState[item.key];
        if (!file) throw new Error(`Missing file: ${item.label}`);
        loaded[item.key] = await parseFile(file);
      }

      setParsed(loaded);

      const currentListing = buildCurrentListing(findListingRow(loaded.titleBullets, auditAsin));
      const context = buildProductContext({
        brandName,
        auditAsin,
        allProductsRows: loaded.allProducts,
        asinSpecificRows: loaded.asinSpecific,
      });

      const keywordOps = computeKeywordOpportunities(loaded.cerebro, auditAsin);
      const prompt = buildAIPrompt({
        brandName,
        auditAsin,
        context,
        currentListing,
        keywordOps,
      });

      setReport({
        currentListing,
        context,
        keywordOps,
        prompt,
        competitorAsins: extractCompetitorAsins(loaded.cerebro).filter(
          (a) => a.toUpperCase() !== auditAsin.toUpperCase()
        ),
      });
    } catch (err) {
      setError(err.message || "Failed to process files");
    } finally {
      setProcessing(false);
    }
  }

  async function generateDraft() {
    if (!report) return;

    if (!apiKey) {
      setError("Add an OpenAI API key to generate the SEO draft.");
      return;
    }

    setDraftLoading(true);
    setError("");

    try {
      const result = await generateWithOpenAI({
        apiKey,
        model,
        prompt: report.prompt,
      });
      setAiDraft(result);
    } catch (err) {
      setError(err.message || "AI generation failed");
    } finally {
      setDraftLoading(false);
    }
  }

  function loadDemoFromTemplate() {
    setBrandName("OakTen");
    setAuditAsin("B0DD2XC38R");
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <AppHeader onDemo={loadDemoFromTemplate} />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1.6fr]">
          <InputPanel
            brandName={brandName}
            setBrandName={setBrandName}
            auditAsin={auditAsin}
            setAuditAsin={setAuditAsin}
            fileState={fileState}
            handleFile={handleFile}
            apiKey={apiKey}
            setApiKey={setApiKey}
            model={model}
            setModel={setModel}
            error={error}
            processFiles={processFiles}
            generateDraft={generateDraft}
            readiness={readiness}
            processing={processing}
            draftLoading={draftLoading}
            report={report}
          />

          <ReportPanel
            report={report}
            aiDraft={aiDraft}
            brandName={brandName}
            auditAsin={auditAsin}
          />
        </div>

        <RequirementNotes />
      </div>
    </div>
  );
}