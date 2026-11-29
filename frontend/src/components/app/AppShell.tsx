"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import { DentRayLoading } from "@/components/loading/DentRayLoading";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { AppNavIcon, appNavItems, BottomNavigation } from "@/components/shared/BottomNavigation";
import { getCurrentUser, signOut } from "@/lib/auth";
import type { DentRayUser } from "@/types/user";

type AppShellProps = {
  children: ReactNode;
};

const UserContext = createContext<DentRayUser | null>(null);

export function useDentRayUser() {
  const user = useContext(UserContext);
  if (!user) {
    throw new Error("DentRay user context is not available.");
  }
  return user;
}

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<DentRayUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    void getCurrentUser().then((currentUser) => {
      if (!isMounted) {
        return;
      }
      if (!currentUser) {
        router.replace("/");
        return;
      }
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleLogout() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  if (isLoading || !user) {
    return <DentRayLoading fullScreen message="Menyiapkan akun" variant="auth" />;
  }

  return (
    <div className="min-h-screen px-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-4 sm:px-5 md:pb-8">
      <UserContext.Provider value={user}>
        <div className="mx-auto grid max-w-6xl gap-4 sm:gap-5 lg:grid-cols-[224px_minmax(0,1fr)]">
          <aside className="sticky top-5 hidden h-[calc(100vh-2.5rem)] flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-4 shadow-[var(--elev-1)] lg:flex">
            <div>
              <Link aria-label="DentRay beranda" className="flex items-center gap-3 px-2 py-2" href="/app">
                <BrandLogo size="sm" />
                <span className="text-sm font-bold text-slate-900">DentRay</span>
              </Link>

              <nav aria-label="Navigasi aplikasi" className="mt-8 flex flex-col gap-1">
                {appNavItems.map((item) => {
                  const isActive = item.href === "/app" ? pathname === item.href : pathname.startsWith(item.href);
                  return (
                    <Link
                      aria-current={isActive ? "page" : undefined}
                      className={`relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none ${
                        isActive
                          ? "bg-clinical-50 text-clinical-700"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                      }`}
                      href={item.href}
                      key={item.href}
                    >
                      <AppNavIcon name={item.icon} />
                      <span>{item.label}</span>
                      {isActive && <span aria-hidden="true" className="absolute right-3 h-1.5 w-1.5 rounded-full bg-clinical-600" />}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <button
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none"
              onClick={handleLogout}
              type="button"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="M10 6H6v12h4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M14 8l4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M8 12h10" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
              </svg>
              <span>Keluar</span>
            </button>
          </aside>

          <div className="min-w-0">{children}</div>
        </div>
      </UserContext.Provider>
      <BottomNavigation pathname={pathname} />
    </div>
  );
}
