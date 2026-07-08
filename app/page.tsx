import { ArrowRight, Bot, Clock3, Gauge, Handshake, SearchCheck, TrendingDown, Workflow } from "lucide-react";
import { Badge } from "@/components/Badge";
import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { getMetrics } from "@/lib/data";

const flow = ["需求诊断", "场景优先级评估", "POC 设计", "Agent/RAG/Workflow 搭建", "效果评估", "规模化推广"];

export default function HomePage() {
  const metrics = getMetrics();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Enterprise AI Transformation Copilot"
        title="企业 AI 转型 POC 工作台"
        description="面向企业客户的 AI 转型 POC 工作台，帮助企业识别高价值 AI 场景，并通过 RAG + Agent + Workflow 快速验证业务价值。"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="知识库命中率" value={metrics.knowledgeHitRate} suffix="%" helper="RAG 可回答问题占比" icon={SearchCheck} />
        <MetricCard label="工单自动分流率" value={metrics.ticketAutoRoutingRate} suffix="%" helper="AI 自动分类和派发占比" icon={Workflow} />
        <MetricCard label="平均响应时间节省" value={metrics.responseTimeSaved} suffix="%" helper="相对人工检索与回复流程" icon={Clock3} />
        <MetricCard label="人工介入率下降" value={metrics.humanInterventionDrop} suffix="%" helper="基于 POC 前后对比估算" icon={TrendingDown} />
      </div>

      <Panel title="企业 AI 转型流程图" description="从客户需求诊断到规模化推广，展示顾问型交付的完整闭环。">
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          {flow.map((step, index) => (
            <div key={step} className="relative rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-semibold text-brand-600 ring-1 ring-slate-200">
                  {index + 1}
                </span>
                {index < flow.length - 1 ? <ArrowRight className="hidden h-4 w-4 text-slate-300 xl:block" /> : null}
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-800">{step}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="作品定位">
          <div className="space-y-3 text-sm leading-6 text-slate-600">
            <p>这不是普通 Chatbot，而是把企业场景诊断、知识库问答、工作流自动化、项目交付和效果评估放在同一个 POC 工作台中。</p>
            <p>适合在求职作品集中展示咨询顾问视角：先判断业务价值，再设计 AI 能力，再用指标证明是否值得上线。</p>
          </div>
        </Panel>
        <Panel title="核心能力映射">
          <div className="flex flex-wrap gap-2">
            {["需求诊断", "RAG 引用", "Agent 报告", "Workflow 分流", "POC 指标", "项目周报", "ROI 评估"].map((item) => (
              <Badge key={item} tone="blue">
                {item}
              </Badge>
            ))}
          </div>
        </Panel>
        <Panel title="建议演示路径">
          <ol className="space-y-2 text-sm leading-6 text-slate-600">
            <li className="flex gap-2">
              <Bot className="mt-1 h-4 w-4 text-brand-600" />
              先用访谈文本生成场景诊断报告。
            </li>
            <li className="flex gap-2">
              <Gauge className="mt-1 h-4 w-4 text-brand-600" />
              再用 RAG 和工单 Workflow 展示 POC 能力。
            </li>
            <li className="flex gap-2">
              <Handshake className="mt-1 h-4 w-4 text-brand-600" />
              最后用效果评估说明上线判断。
            </li>
          </ol>
        </Panel>
      </div>
    </div>
  );
}
