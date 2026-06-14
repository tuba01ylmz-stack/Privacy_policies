import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { DemoResult } from "./types";
import { ResultPanel } from "./ResultPanel";

interface DemoSectionProps {
  id: string;
  category: string;
  title: string;
  description: string;
  vulnerableButton: string;
  secureButton: string;
  onVulnerable: () => DemoResult;
  onSecure: () => DemoResult;
  codeVulnerable: string;
  codeSecure: string;
}

export function DemoSection({
  id,
  category,
  title,
  description,
  vulnerableButton,
  secureButton,
  onVulnerable,
  onSecure,
  codeVulnerable,
  codeSecure,
}: DemoSectionProps) {
  const [result, setResult] = useState<DemoResult | null>(null);
  const [showCode, setShowCode] = useState(false);

  return (
    <section id={id} className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-muted/40">
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{category}</span>
        <h2 className="text-foreground mt-0.5">{title}</h2>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          {/* using raw <button> — no kit Button component present */}
          <button
            onClick={() => setResult(onVulnerable())}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 active:scale-95 transition-all text-sm flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-red-300" />
            {vulnerableButton}
          </button>
          <button
            onClick={() => setResult(onSecure())}
            className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 active:scale-95 transition-all text-sm flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-green-300" />
            {secureButton}
          </button>
        </div>

        <ResultPanel result={result} onClose={() => setResult(null)} />

        <button
          onClick={() => setShowCode((s) => !s)}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {showCode ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {showCode ? "Kodu Gizle" : "Kod Karşılaştırmasını Göster"}
        </button>

        {showCode && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-red-600 mb-1">Güvensiz Uygulama (Vulnerable)</p>
              <pre className="text-xs bg-gray-950 text-red-300 p-3 rounded-lg overflow-x-auto font-mono whitespace-pre-wrap">{codeVulnerable}</pre>
            </div>
            <div>
              <p className="text-xs font-semibold text-green-600 mb-1">Güvenli Uygulama (Secure)</p>
              <pre className="text-xs bg-gray-950 text-green-300 p-3 rounded-lg overflow-x-auto font-mono whitespace-pre-wrap">{codeSecure}</pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
