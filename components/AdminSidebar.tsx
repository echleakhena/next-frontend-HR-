"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  WalletCards,
  LogOut,
  Building2,
  ChevronRight,
  Terminal,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Employees",
    href: "/employees",
    icon: Users,
  },
  {
    name: "Payroll",
    href: "/payroll",
    icon: WalletCards,
  },
  {
    name: "Terminal",
    href: "/terminal",
    icon: Terminal,
  },
];

type LoginUser = {
  id: number;
  name: string;
  username: string;
  role: string;
  status: string;
};

export default function AdminSidebar() {
  const pathname = usePathname();

  const [user, setUser] = useState<LoginUser | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("hrm_user");

    if (savedUser) {
      try {
        Promise.resolve().then(() => setUser(JSON.parse(savedUser)));
      } catch {
        Promise.resolve().then(() => setUser(null));
      }
    }
  }, []);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  }

  function handleLogout() {
    localStorage.removeItem("hrm_token");
    localStorage.removeItem("hrm_user");

    window.location.href = "/login";
  }

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 border-r border-slate-800 bg-slate-950 text-white md:block">
      <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30">
          <Building2 size={24} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">HRM Admin</h1>
          <p className="text-xs text-slate-400">Management Dashboard</p>
        </div>
      </div>

      <div className="px-4 py-5">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-slate-900 text-slate-400 group-hover:bg-slate-800 group-hover:text-white"
                    }`}
                  >
                    <Icon size={19} />
                  </span>

                  {item.name}
                </span>

                {active && <ChevronRight size={16} />}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 w-full border-t border-slate-800 p-4">
        <div className="mb-4 rounded-xl bg-slate-900 p-4">
          <p className="text-sm font-semibold text-white">
            {user?.name || "Admin User"}
          </p>

          <p className="text-xs text-slate-400">
            {user?.username ? `@${user.username}` : "admin"}
          </p>

          <div className="mt-3 inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            {user?.role || "admin"}
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10">
            <LogOut size={19} />
          </span>
          Logout
        </button>
      </div>
    </aside>
  );
}
