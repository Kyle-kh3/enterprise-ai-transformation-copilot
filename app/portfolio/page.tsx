import { CheckCircle2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/Badge";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";

const projectLinks = [
  {
    label: "GitHub 源码",
    value: "github.com/Kyle-kh3/enterprise-ai-transformation-copilot",
    href: "https://github.com/Kyle-kh3/enterprise-ai-transformation-copilot"
  },
  {
    label: "线上 Demo",
    value: "enterprise-ai-transformation-copilo.vercel.app",
    href: "https://enterprise-ai-transformation-copilo.vercel.app"
  }
];

const abilities = [
  "企业业务场景理解",
  "AI Agent / RAG / Workflow 设计",
  "POC 快速搭建",
  "项目交付与客户沟通",
  "效果评估与数据分析",
  "产品化思维"
];

export default function PortfolioPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Portfolio Brief"
        title="作品集展示：企业 AI 转型 POC 工作台"
        description="这个页面专门用于投递岗位时给 HR 和面试官快速理解项目背景、岗位匹配度、技术架构、演示步骤和可复用方法论。"
      />

      <Panel title="作者与项目链接">
        <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="rounded-lg bg-brand-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">Candidate</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">Kaihang Deng</p>
            <p className="mt-1 text-sm text-slate-600">GitHub：Kyle-kh3</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              本项目由我从 0 到 1 独立设计与开发，用于展示企业 AI 转型顾问岗位所需的业务诊断、POC 搭建和 AI 应用落地能力。
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {projectLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-brand-200 hover:bg-brand-50"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-950">{link.label}</p>
                  <ExternalLink className="h-4 w-4 text-brand-600" />
                </div>
                <p className="mt-2 break-all text-sm leading-6 text-slate-600">{link.value}</p>
              </a>
            ))}
          </div>
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="项目背景">
          <p className="text-sm leading-7 text-slate-700">
            企业在引入 AI 时，真正难点通常不是单点 Chatbot，而是如何找到高价值场景、把内部知识转成可引用答案、把 AI 嵌入业务流程，并用数据证明是否值得上线。本项目模拟企业将客服、HR、财务、销售和项目管理接入 AI 的完整 POC。
          </p>
        </Panel>
        <Panel title="为什么适合飞书企业 AI 转型顾问岗位">
          <p className="text-sm leading-7 text-slate-700">
            项目体现了从客户访谈、场景识别、POC 方案设计、RAG/Agent/Workflow 搭建，到效果评估与规模化推广建议的完整顾问工作链路，适合展示企业数字化转型、AI 应用落地和产品化交付能力。
          </p>
        </Panel>
      </div>

      <Panel title="业务场景">
        <div className="grid gap-3 md:grid-cols-3">
          {["客服重复问答", "HR 入职答疑", "财务报销解释", "销售 SOP 回复", "项目周报生成", "POC 效果评估"].map((item) => (
            <div key={item} className="border-l-2 border-brand-500 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800">
              {item}
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="技术架构">
        <div className="grid gap-3 md:grid-cols-4">
          {[
            ["Frontend", "Next.js + TypeScript + Tailwind CSS"],
            ["Backend", "Next.js API Routes"],
            ["LLM", "Mock LLM 默认运行，预留 OpenAI / DeepSeek"],
            ["RAG", "Markdown/JSON 风格本地知识库检索，带引用来源"],
            ["Workflow", "工单分类、优先级、升级判断和 action items"],
            ["Dashboard", "Recharts 指标趋势和上线标准判断"],
            ["Data", "SOP、FAQ、工单、项目、会议纪要、政策模拟数据"],
            ["Deployment", "Vercel 一键部署"]
          ].map(([title, body]) => (
            <div key={title} className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-950">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="核心功能截图区域">
        <div className="grid gap-3 md:grid-cols-3">
          {["首页 Dashboard", "场景诊断 Agent", "RAG 引用问答", "工单 Workflow", "项目周报 Agent", "效果评估 Dashboard"].map((item) => (
            <div key={item} className="flex aspect-[16/10] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-sm font-medium text-slate-500">
              {item}
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="Demo 使用步骤">
          <ol className="space-y-3 text-sm leading-6 text-slate-700">
            <li>1. 首页查看项目定位、核心指标和企业 AI 转型流程。</li>
            <li>2. 在场景诊断页输入客户访谈，生成顾问式诊断报告。</li>
            <li>3. 在 RAG 页提问，查看带引用来源的知识库回答。</li>
            <li>4. 在工单页提交工单，观察 AI 分类、升级和状态流转。</li>
            <li>5. 在周报页查看项目经理式客户周报。</li>
            <li>6. 在效果评估页判断是否达到试点上线标准。</li>
          </ol>
        </Panel>
        <Panel title="可复用方法论">
          <ul className="space-y-3 text-sm leading-6 text-slate-700">
            <li>从高频、低风险、可度量的业务问题切入。</li>
            <li>先做 POC 验证价值，再讨论规模化推广。</li>
            <li>所有 AI 回答必须保留引用、边界和人工确认机制。</li>
            <li>用命中率、人工介入率、满意度和 ROI 判断上线阶段。</li>
          </ul>
        </Panel>
      </div>

      <Panel title="我在项目中体现的能力">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {abilities.map((ability) => (
            <div key={ability} className="flex items-center gap-2 text-sm font-medium text-slate-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {ability}
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["企业 SaaS", "AI 转型咨询", "RAG", "Agent", "Workflow", "POC 交付", "数据评估"].map((item) => (
            <Badge key={item} tone="blue">
              {item}
            </Badge>
          ))}
        </div>
      </Panel>
    </div>
  );
}
