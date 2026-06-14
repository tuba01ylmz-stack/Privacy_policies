import { AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import type { DemoResult } from "./types";

interface ResultPanelProps {
  result: DemoResult | null;
  onClose: () => void;
}

export function ResultPanel({ result, onClose }: ResultPanelProps) {
  if (!result) return null;

  const colors = {
    vulnerable: {
      bg: "bg-red-50 border-red-300",
      header: "bg-red-100 border-red-300",
      icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
      badge: "bg-red-600 text-white",
      label: "AÇIK / ZAFİYET",
    },
    secure: {
      bg: "bg-green-50 border-green-300",
      header: "bg-green-100 border-green-300",
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
      badge: "bg-green-600 text-white",
      label: "GÜVENLİ",
    },
    info: {
      bg: "bg-blue-50 border-blue-300",
      header: "bg-blue-100 border-blue-300",
      icon: <Info className="w-5 h-5 text-blue-600" />,
      badge: "bg-blue-600 text-white",
      label: "BİLGİ",
    },
  };

  const c = colors[result.type];

  return (
    <div className={`border rounded-lg overflow-hidden ${c.bg} mt-4`}>
      <div className={`flex items-center justify-between px-4 py-3 border-b ${c.header}`}>
        <div className="flex items-center gap-2">
          {c.icon}
          <span className={`text-xs px-2 py-0.5 rounded font-mono ${c.badge}`}>{c.label}</span>
          <span className="font-medium text-sm text-foreground">{result.title}</span>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <p className="text-sm text-foreground">{result.description}</p>

        {result.payload && (
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">İstek / Yük (Payload)</p>
            <pre className="text-xs bg-background border border-border rounded p-3 overflow-x-auto text-foreground font-mono whitespace-pre-wrap">{result.payload}</pre>
          </div>
        )}

        {result.response && (
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Yanıt (Response)</p>
            <pre className="text-xs bg-background border border-border rounded p-3 overflow-x-auto text-foreground font-mono whitespace-pre-wrap">{result.response}</pre>
          </div>
        )}

        {result.logOutput && result.logOutput.length > 0 && (
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Sunucu Log Çıktısı</p>
            <div className="bg-gray-900 rounded p-3 space-y-1">
              {result.logOutput.map((line, i) => (
                <p key={i} className="text-xs font-mono text-green-400">{line}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
