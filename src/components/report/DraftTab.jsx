import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DraftTab({ aiDraft }) {
  if (!aiDraft) {
    return (
      <div className="mt-6 rounded-2xl border border-dashed bg-slate-50 p-10 text-center text-sm text-slate-500">
        Add an API key, then click <span className="font-medium text-slate-800">Generate AI Draft</span>.
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Suggested title</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm leading-7 text-slate-800">{aiDraft.title}</div>
          <div className="mt-3 text-xs text-slate-500">
            Character count: {String(aiDraft.title || "").length}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(aiDraft.bullets || []).map((bullet, idx) => (
          <Card key={idx} className="rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Suggested bullet {idx + 1}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-slate-700">{bullet}</CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Why the model chose this draft</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-700">
          <div>
            <span className="font-medium text-slate-900">Primary keywords used:</span>{" "}
            {(aiDraft.reasoning?.primary_keywords_used || []).join(", ") || "—"}
          </div>
          <div>
            <span className="font-medium text-slate-900">Secondary keywords considered:</span>{" "}
            {(aiDraft.reasoning?.secondary_keywords_considered || []).join(", ") || "—"}
          </div>
          <div>
            <span className="font-medium text-slate-900">Notes:</span>{" "}
            {aiDraft.reasoning?.notes || "—"}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}