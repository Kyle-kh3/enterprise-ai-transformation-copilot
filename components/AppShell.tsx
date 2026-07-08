"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bot, ClipboardList, FileText, Home, LayoutDashboard, Library, Route, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首页 Dashboard", icon: Home },
  { href: "/diagnosis", label: "场景诊断 Agent", icon: Bot },
  { href: "/rag", label: "知识库 RAG", icon: Library },
  { href: "/workflow", label: "工单 Workflow", icon: Route },
  { href: "/weekly-report", label: "项目周报 Agent", icon: FileText },
  { href: "/evaluation", label: "效果评估", icon: BarChart3 },
  { href: "/portfolio", label: "作品集展示", icon: ClipboardList }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
        <Link href="/" className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Enterprise AI</p>
            <p className="text-xs text-slate-500">Transformation Copilot</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  active ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-4 right-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <LayoutDashboard className="h-4 w-4 text-brand-600" />
            POC Showcase
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            面向飞书企业 AI 转型顾问岗位的可演示项目，覆盖咨询诊断、RAG、Agent、Workflow 与评估闭环。
          </p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-brand-600" />
            Enterprise AI Copilot
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium",
                  pathname === item.href ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600"
                )}
              >
                {item.label.replace("页面", "")}
              </Link>
            ))}
          </div>
        </header>
        <main className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
