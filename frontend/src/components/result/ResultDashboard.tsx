"use client";

import Link from "next/link";

import { Button } from "@/components/ui/Button";
import type { PredictionResponse } from "@/types/prediction";
import { ResultImageGrid } from "./ResultImageGrid";

type ResultDashboardProps = {
  result: PredictionResponse;
  onReset: () => void;
};

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function formatPercent(value?: number) {
  if (typeof value !== "number" || Number.isNaN(value)) return "–";
  return `${value.toFixed(2)}%`;
}

export function ResultDashboard({ result, onReset }: ResultDashboardProps) {
  const disclaimer = result.disclaimer ?? "Skrining awal, bukan pengganti dokter gigi.";
  const hasArea = typeof result.segmented_area_percentage === "number";
  const area = result.segmented_area_percentage ?? 0;

  const facts = [
    {
      label: "Area terindikasi",
      value: formatPercent(result.segmented_area_percentage),
      note: hasArea && area < 0.2 ? "Sangat kecil" : "Dari seluruh foto"
    },
    {
      label: "Resolusi foto",
      value:
        result.image_width && result.image_height
          ? `${result.image_width}×${result.image_height}`
          : "–",
      note: "Piksel asli"
    }
  ];

  return (
    <section className="space-y-4">
      <header className="px-1">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-clinical-600">Hasil</p>
        <h2 className="mt-1.5 text-[1.7rem] font-bold leading-tight tracking-[-0.035em] text-slate-950">
          Area terindikasi ditandai merah
        </h2>
      </header>

      <ResultImageGrid result={result} />

      <div className="grid grid-cols-2 gap-3">
        {facts.map((fact) => (
          <div className="glass-card rounded-2xl p-4" key={fact.label}>
            <p className="text-xs text-slate-500">{fact.label}</p>
            <p className="mt-1 text-xl font-bold tracking-[-0.03em] text-slate-900">{fact.value}</p>
            <p className="mt-0.5 text-[0.7rem] text-slate-400">{fact.note}</p>
          </div>
        ))}
      </div>

      {result.warnings && result.warnings.length > 0 && (
        <ul className="space-y-2">
          {result.warnings.map((warning) => (
            <li className="rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" key={warning}>
              {warning}
            </li>
          ))}
        </ul>
      )}

      <div className="rounded-2xl border border-amber-200/70 bg-amber-50 px-4 py-3.5 text-sm leading-6 text-amber-950">
        {disclaimer}
      </div>

      <div className="glass-card rounded-2xl p-4">
        <p className="text-sm font-bold text-slate-900">Langkah berikutnya</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Bawa hasil ini saat konsultasi. Dokter gigi perlu memeriksa langsung untuk memastikan.
        </p>
        <Link
          className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-clinical-700 hover:text-clinical-600"
          href="/app/history"
        >
          Lihat riwayat skrining
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={() => downloadDataUrl(result.overlay, "dentray-overlay.png")} type="button">
          Unduh Hasil
        </Button>
        <Button className="flex-1" onClick={onReset} type="button" variant="secondary">
          Skrining Ulang
        </Button>
      </div>
    </section>
  );
}
