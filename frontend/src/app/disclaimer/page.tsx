import { Section } from "@/components/shared/Section";
import { Card } from "@/components/ui/Card";
import { Glyph } from "@/components/ui/Glyph";
import { IconBadge } from "@/components/ui/IconBadge";
import { LinkButton } from "@/components/ui/Button";

export const metadata = {
  title: "Catatan Medis"
};

const notes = [
  "Hasil bergantung pada kualitas foto — pastikan gigi terlihat jelas, cahaya cukup, tanpa bayangan.",
  "Ini skrining visual awal, bukan diagnosis. Akurasi terbatas dan tidak menggantikan pemeriksaan klinis.",
  "Ada keluhan nyeri, bengkak, atau gigi bergetar? Segera konsultasikan ke dokter gigi.",
  "Gunakan hasil sebagai bahan bicara saat konsultasi, bukan keputusan akhir."
] as const;

export default function DisclaimerPage() {
  return (
    <Section
      eyebrow="Perhatian Medis"
      title="Catatan medis penting"
      description="Baca sebelum menggunakan DentRay. Keamanan Anda prioritas kami."
    >
      <Card className="max-w-4xl rounded-2xl">
        <IconBadge tone="red">
          <Glyph name="shield" />
        </IconBadge>
        <p className="mt-4 text-base font-semibold leading-7 text-slate-950">
          DentRay adalah alat bantu skrining visual awal, bukan pengganti pemeriksaan klinis dokter gigi.
        </p>
        <div className="mt-6 grid gap-3 text-sm leading-6 text-slate-600">
          {notes.map((note) => (
            <div
              key={note}
              className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4"
            >
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
              {note}
            </div>
          ))}
        </div>
      </Card>

      <div className="mt-8 flex items-center justify-center">
        <LinkButton variant="secondary" href="/app/scan">
          Saya mengerti, lanjut ke skrining
        </LinkButton>
      </div>
    </Section>
  );
}