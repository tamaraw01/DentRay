import { DetectionExample } from "@/components/shared/DetectionExample";
import { Section } from "@/components/shared/Section";
import { LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Glyph } from "@/components/ui/Glyph";
import { IconBadge, type BadgeTone } from "@/components/ui/IconBadge";

export const metadata = {
  title: "Cara Kerja"
};

const workflow = [
  {
    icon: "photo",
    tone: "blue" as BadgeTone,
    title: "Ambil satu foto",
    body: "Kamera langsung atau pilih dari galeri. Gigi terlihat jelas, cahaya cukup, tanpa bayangan."
  },
  {
    icon: "scan",
    tone: "green" as BadgeTone,
    title: "Analisis otomatis",
    body: "Model menandai area yang mencurigakan pada foto Anda."
  },
  {
    icon: "spark",
    tone: "amber" as BadgeTone,
    title: "Baca hasilnya",
    body: "Area terindikasi ditandai merah. Simpan hasilnya untuk dibawa ke dokter gigi."
  }
] as const;

const limits = [
  "Hasil bergantung pada kualitas foto.",
  "Bukan diagnosis, bukan pengganti dokter gigi.",
  "Ada keluhan nyeri atau bengkak? Segera periksa."
] as const;

export default function HowItWorksPage() {
  return (
    <Section
      eyebrow="Alur Skrining"
      title="Cara DentRay bekerja"
      description="Tiga langkah, satu hasil visual. Tidak perlu memasang apa pun."
      headingLevel="h1"
    >
      <ol className="grid gap-4 md:grid-cols-3">
        {workflow.map((item, index) => (
          <Card className="rounded-2xl" key={item.title}>
            <div className="flex items-center justify-between gap-3">
              <IconBadge tone={item.tone}>
                <Glyph name={item.icon} />
              </IconBadge>
              <span className="font-heading text-3xl font-bold leading-none text-slate-200">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.body}</p>
          </Card>
        ))}
      </ol>

      <DetectionExample className="mt-6" />

      <div className="mt-6 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-2xl">
          <h2 className="text-lg font-bold text-slate-950">Yang perlu diingat</h2>
          <ul className="mt-3 space-y-2.5">
            {limits.map((item) => (
              <li className="flex gap-2.5 text-sm leading-6 text-slate-600" key={item}>
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="flex flex-col items-start justify-between gap-4 rounded-2xl">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Siap mencoba?</h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">Siapkan foto gigi yang terang, lalu mulai.</p>
          </div>
          <LinkButton className="w-full sm:w-auto" href="/app/scan">
            Mulai Skrining
          </LinkButton>
        </Card>
      </div>
    </Section>
  );
}
