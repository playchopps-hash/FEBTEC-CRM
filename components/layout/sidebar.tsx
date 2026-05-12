"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ClipboardCheck, FileText, FolderKanban, Gauge, ListTodo, MessagesSquare, UserRound, Files } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/firmen", label: "Firmen", icon: Building2 },
  { href: "/ansprechpartner", label: "Ansprechpartner", icon: UserRound },
  { href: "/anfragen", label: "Anfragen", icon: MessagesSquare },
  { href: "/technische-bewertung", label: "Technische Bewertung", icon: ClipboardCheck },
  { href: "/angebote", label: "Angebote", icon: FileText },
  { href: "/projekte", label: "Projekte", icon: FolderKanban },
  { href: "/aufgaben", label: "Aufgaben", icon: ListTodo },
  { href: "/dateien", label: "Dateien", icon: Files },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 border-r bg-white p-4">
      <div className="mb-8">
        <h1 className="text-lg font-semibold">FEBTEC CRM</h1>
        <p className="text-sm text-slate-500">Technisches B2B-Management</p>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
