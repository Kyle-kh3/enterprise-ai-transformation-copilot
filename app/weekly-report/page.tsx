"use client";

import { FileText, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/Badge";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import projectsData from "@/data/projects.json";
import type { ProjectTask } from "@/types";

type WeeklyReport = {
  executiveSummary: string;
  completed: string[];
  risks: string[];
  keyIssues: string[];
  nextWeek: string[];
  customerInputs: string[];
  managementSummary: string;
};

export default function WeeklyReportPage() {
  const [report, setReport] = useState<WeeklyReport | null>(null);
  const [loading, setLoading] = useState(false);
  const projects = projectsData as ProjectTask[];

  useEffect(() => {
    generateReport();
  }, []);

  async function generateReport() {
    setLoading(true);
    const response = await fetch("/api/weekly-report");
    const data = (await response.json()) as WeeklyReport;
    setReport(data);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Project Weekly Report Agent"
        title="项目周报 Agent"
        description="基于企业 AI 转型 POC 任务数据，自动生成面向客户和管理层的项目周报，覆盖完成事项、延期风险、关键问题和下周计划。"
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={generateReport}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
          重新生成周报
        </button>
      </div>

      <Panel title="项目任务数据">
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-4 py-3">项目</th>
                <th className="px-4 py-3">负责人</th>
                <th className="px-4 py-3">状态</th>
                <th className="px-4 py-3">进度</th>
                <th className="px-4 py-3">主要风险</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {projects.map((project) => (
                <tr key={project.id} className="bg-white">
                  <td className="px-4 py-3 font-medium text-slate-900">{project.project}</td>
                  <td className="px-4 py-3 text-slate-600">{project.owner}</td>
                  <td className="px-4 py-3">
                    <Badge tone={project.status === "延期风险" ? "red" : project.status === "已完成" ? "green" : "blue"}>{project.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{project.progress}%</td>
                  <td className="px-4 py-3 text-slate-600">{project.risks[0] || "暂无重大风险"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {report ? (
        <div className="grid gap-5 xl:grid-cols-2">
          <Panel title="管理层摘要">
            <p className="text-sm leading-7 text-slate-700">{report.executiveSummary}</p>
            <p className="mt-4 rounded-lg bg-brand-50 p-3 text-sm leading-6 text-brand-800">{report.managementSummary}</p>
          </Panel>
          <ReportList title="本周完成事项" items={report.completed} />
          <ReportList title="延期风险" items={report.risks} tone="red" />
          <ReportList title="关键问题" items={report.keyIssues} tone="amber" />
          <ReportList title="下周计划" items={report.nextWeek} />
          <ReportList title="需要客户配合事项" items={report.customerInputs} tone="blue" />
        </div>
      ) : null}
    </div>
  );
}

function ReportList({ title, items, tone = "slate" }: { title: string; items: string[]; tone?: "red" | "amber" | "blue" | "slate" }) {
  return (
    <Panel title={title}>
      <ul className="space-y-2 text-sm leading-6 text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex gap-2 border-b border-slate-100 pb-2 last:border-0">
            <Badge tone={tone === "slate" ? "slate" : tone}>事项</Badge>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
