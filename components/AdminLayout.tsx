"use client";

import { ReactNode } from "react";
import AdminSidebar from "./AdminSidebar";
import AuthGuard from "./AuthGuard";

type AdminLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
};

export default function AdminLayout({
  title,
  subtitle,
  children,
  actions,
}: AdminLayoutProps) {
  return (
    <AuthGuard>
      <main className="min-h-screen bg-slate-100">
        <AdminSidebar />

        <section className="md:ml-72">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
            <div className="flex min-h-20 flex-col justify-between gap-3 px-5 py-4 md:flex-row md:items-center md:px-8">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{title}</h1>

                {subtitle && (
                  <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                )}
              </div>

              {actions && <div>{actions}</div>}
            </div>
          </header>

          <div className="p-5 md:p-8">{children}</div>
        </section>
      </main>
    </AuthGuard>
  );
}