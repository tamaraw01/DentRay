"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { useDentRayUser } from "@/components/app/AppShell";
import { DentRayMascot } from "@/components/mascot/DentRayMascot";
import { LinkButton } from "@/components/ui/Button";
import { Glyph } from "@/components/ui/Glyph";
import { IconBadge, type BadgeTone } from "@/components/ui/IconBadge";
import { listScanSessions } from "@/lib/scan-storage";
import type { ScanSessionSummary } from "@/types/scan";

const shortcuts = [
  { href: "/how-it-works", label: "Cara Kerja", icon: "info", tone: "amber" },
  { href: "/app/history", label: "Riwayat", icon: "history", tone: "green" },
  { href: "/app/profile", label: "Profil", icon: "profile", tone: "violet" }
] as const;

export function AppHome() {
  const user = useDentRayUser();
  const [sessions, setSessions] = useState<ScanSessionSummary[]>([]);

  useEffect(() => {
    void listScanSessions(user)
      .then(setSessions)
      .catch(() => setSessions([]));
  }, [user]);

  const firstName = user.fullName?.split(" ")[0] || user.email?.split("@")[0] || "Pengguna";

  const stats = useMemo(() => {
    const totalImages = sessions.reduce((sum, session) => sum + (session.total_images ?? 0), 0);
    const latest = sessions[0] ?? null;
    return [
      { icon: "scan", tone: "blue" as BadgeTone, label: "Total skrining", value: String(sessions.length) },
      { icon: "photo", tone: "green" as BadgeTone, label: "Foto dianalisis", value: String(totalImages) },
      {
        icon: "calendar",
        tone: "amber" as BadgeTone,
        label: "Terakhir",
        value: latest
          ? new Date(latest.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })
          : "–"
      }
    ] as const;
  }, [sessions]);

  const recent = sessions.slice(0, 3);

  return (
    <div className="space-y-4">
      <section className="glass-card relative overflow-hidden rounded-[1.75rem] px-5 pb-6 pt-6 sm:px-7 sm:pb-7">
        <div className="relative z-10 max-w-[19rem] sm:max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-clinical-600">Beranda</p>
          <h1 className="mt-2 text-[1.7rem] font-bold leading-[1.1] tracking-[-0.04em] text-slate-950 sm:text-4xl">
            Halo, {firstName}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Satu foto gigi yang terang sudah cukup untuk mulai.
          </p>
        </div>

        <DentRayMascot
          animated
          priority
          className="pointer-events-none absolute -right-3 bottom-0 z-0"
          size="lg"
          sizeClassName="h-40 w-28 sm:h-56 sm:w-40"
        />

        <div className="relative z-10 mt-6 flex flex-col gap-2.5 sm:flex-row">
          <LinkButton className="min-h-12 flex-1 rounded-2xl sm:flex-none sm:px-6" href="/app/scan">
            Mulai Skrining
          </LinkButton>
          <LinkButton
            className="min-h-12 flex-1 rounded-2xl sm:flex-none sm:px-6"
            href="/app/history"
            variant="secondary"
          >
            Riwayat
          </LinkButton>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {stats.map((stat) => (
          <div className="glass-card rounded-2xl p-3.5 sm:p-4" key={stat.label}>
            <IconBadge size="sm" tone={stat.tone}>
              <Glyph name={stat.icon} />
            </IconBadge>
            <p className="mt-3 text-[0.7rem] leading-snug text-slate-500">{stat.label}</p>
            <p className="mt-0.5 text-xl font-bold tracking-[-0.03em] text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <section className="glass-card rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">Aktivitas terakhir</h2>
          {recent.length > 0 && (
            <Link className="text-xs font-semibold text-clinical-700 hover:text-clinical-600" href="/app/history">
              Lihat semua
            </Link>
          )}
        </div>

        {recent.length === 0 ? (
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Belum ada skrining. Hasil pertama Anda akan tampil di sini setelah analisis selesai.
          </p>
        ) : (
          <ul className="mt-3.5 space-y-2">
            {recent.map((session) => (
              <li key={session.id}>
                <Link
                  className="flex min-h-14 items-center gap-3 rounded-xl bg-slate-50/70 px-3 py-2.5 transition-colors hover:bg-slate-100/80"
                  href={`/app/history/${session.id}`}
                >
                  <IconBadge size="sm" tone="blue">
                    <Glyph name="scan" />
                  </IconBadge>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">Sesi skrining</p>
                    <p className="truncate text-xs text-slate-500">
                      {new Date(session.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                      })}{" "}
                      · {session.total_images} foto
                    </p>
                  </div>
                  <Glyph className="h-4 w-4 shrink-0 text-slate-300" name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <nav aria-label="Pintasan" className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {shortcuts.map((item) => (
          <Link
            className="glass-card flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl p-3 text-center transition-colors hover:border-clinical-200"
            href={item.href}
            key={item.href}
          >
            <IconBadge size="sm" tone={item.tone}>
              <Glyph name={item.icon} />
            </IconBadge>
            <span className="text-xs font-semibold leading-tight text-slate-700">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
