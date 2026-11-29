import { Section } from "@/components/shared/Section";
import { Card } from "@/components/ui/Card";
import { Glyph } from "@/components/ui/Glyph";
import { IconBadge } from "@/components/ui/IconBadge";
import { LinkButton } from "@/components/ui/Button";

export const metadata = {
  title: "Tentang DentRay"
};

export default function AboutPage() {
  return (
    <Section
      eyebrow="Tentang Kami"
      title="Skrining gigi cerdas, dari satu foto"
      description="DentRay membantu Anda melihat area gigi yang perlu diperhatikan. Cepat, visual, tanpa pemasangan."
      headingLevel="h1"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="rounded-2xl">
          <IconBadge tone="blue">
            <Glyph name="scan" />
          </IconBadge>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.03em] text-slate-950">Visualisasi area yang perlu diperhatikan</h2>
          <p className="mt-2 leading-7 text-slate-600">
            Foto gigi dianalisis secara otomatis. Area yang terindikasi ditandai dengan jelas pada overlay merah.
            Simpan gambar hasil untuk dibawa ke konsultasi dokter gigi.
          </p>
        </Card>

        <Card className="rounded-2xl">
          <IconBadge tone="red">
            <Glyph name="shield" />
          </IconBadge>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.03em] text-slate-950">Bukan diagnosis, bukan pengganti dokter</h2>
          <p className="mt-2 leading-7 text-slate-600">
            Akurasi bergantung pada kualitas foto. Hasil ini skrining awal. Selalu konfirmasi dengan dokter gigi
            untuk penanganan yang tepat.
          </p>
        </Card>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <Card className="rounded-2xl">
          <IconBadge tone="green">
            <Glyph name="photo" />
          </IconBadge>
          <h3 className="mt-4 text-base font-bold text-slate-950">Cukup satu foto</h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">Kamera atau galeri. Tidak perlu daftar untuk mencoba.</p>
        </Card>

        <Card className="rounded-2xl">
          <IconBadge tone="violet">
            <Glyph name="spark" />
          </IconBadge>
          <h3 className="mt-4 text-base font-bold text-slate-950">Hasil visual instan</h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">Overlay merah menandai area mencurigakan dalam hitungan detik.</p>
        </Card>

        <Card className="rounded-2xl">
          <IconBadge tone="amber">
            <Glyph name="calendar" />
          </IconBadge>
          <h3 className="mt-4 text-base font-bold text-slate-950">Riwayat tersimpan</h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">Login untuk melacak perubahan gigi dari waktu ke waktu.</p>
        </Card>
      </div>

      <div className="mt-8 flex items-center justify-center">
        <LinkButton className="w-full sm:w-auto" href="/app/scan">
          Coba Skrining Sekarang
        </LinkButton>
      </div>
    </Section>
  );
}