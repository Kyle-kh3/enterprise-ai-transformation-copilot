"use client";

import { Loader2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/Badge";
import { ExampleButtons } from "@/components/ExampleButtons";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import type { Ticket } from "@/types";

const examples = [
  "客户反馈 API 调用失败，怀疑是权限配置问题，要求今天内解决。",
  "员工询问上海出差住宿费报销需要哪些材料。",
  "销售同学需要向制造业客户解释产品是否支持私有化部署。",
  "新员工说无法访问入职培训系统，请 HR 协助处理。"
];

type WorkflowResult = {
  ticket: Ticket;
  initialReply: string;
  actionItems: string[];
};

const statuses: Ticket["status"][] = ["新建", "AI 已分类", "待人工确认", "处理中", "已解决"];

export default function WorkflowPage() {
  const [description, setDescription] = useState(examples[0]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [result, setResult] = useState<WorkflowResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/tickets")
      .then((response) => response.json())
      .then((data: Ticket[]) => setTickets(data));
  }, []);

  async function submitTicket() {
    setLoading(true);
    const response = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description })
    });
    const data = (await response.json()) as WorkflowResult;
    setResult(data);
    setTickets((current) => [data.ticket, ...current]);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Ticket Workflow"
        title="工单 Workflow"
        description="模拟企业内部工单处理流程，由 AI 完成分类、优先级判断、人工升级判断、推荐处理人、初步回复和下一步 action items。"
      />

      <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
        <Panel title="提交工单" description="输入一条客户或员工问题，系统会写入工单列表并展示状态流转。">
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="min-h-40 w-full resize-none rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          />
          <div className="mt-3">
            <ExampleButtons examples={examples} onPick={setDescription} />
          </div>
          <button
            type="button"
            onClick={submitTicket}
            disabled={loading}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            运行 Workflow
          </button>
        </Panel>

        <div className="space-y-5">
          {result ? (
            <>
              <Panel title="AI 自动处理结果">
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  <Info label="工单分类" value={result.ticket.category} />
                  <Info label="优先级" value={result.ticket.priority} />
                  <Info label="推荐处理人" value={result.ticket.assigneeRole} />
                  <Info label="人工升级" value={result.ticket.needsEscalation ? "需要" : "不需要"} />
                </div>
                <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-700">{result.initialReply}</p>
              </Panel>

              <Panel title="下一步 Action Items">
                <ul className="space-y-2 text-sm leading-6 text-slate-700">
                  {result.actionItems.map((item) => (
                    <li key={item} className="border-b border-slate-100 pb-2 last:border-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </Panel>
            </>
          ) : null}

          <Panel title="工单列表与状态流转">
            <div className="space-y-4">
              {tickets.map((ticket) => (
                <div key={ticket.id} className="border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {ticket.id} · {ticket.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{ticket.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone="blue">{ticket.category}</Badge>
                      <Badge tone={ticket.priority === "高" ? "red" : ticket.priority === "中" ? "amber" : "green"}>{ticket.priority}</Badge>
                    </div>
                  </div>
                  <div className="mt-3 grid gap-2 md:grid-cols-5">
                    {statuses.map((status) => {
                      const reached = statuses.indexOf(status) <= statuses.indexOf(ticket.status);
                      return (
                        <div key={status} className={reached ? "rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700" : "rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500"}>
                          {status}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
