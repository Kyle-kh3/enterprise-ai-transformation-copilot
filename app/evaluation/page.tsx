import { Activity, Bot, Clock3, Gauge, Handshake, SearchCheck, TrendingUp, Users } from "lucide-react";
import { Badge } from "@/components/Badge";
import { CategoryBarChart, MetricsTrendChart, TicketSplitChart } from "@/components/Charts";
import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { getMetrics } from "@/lib/data";

export default function EvaluationPage() {
  const metrics = getMetrics();
  const humanInterventionRate = Math.round((metrics.humanIntervention / metrics.ticketTotal) * 100);
  const meetsLaunchStandard = metrics.knowledgeHitRate > 75 && humanInterventionRate < 35 && metrics.userSatisfaction > 4.0;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="POC Evaluation Dashboard"
        title="效果评估 Dashboard"
        description="用工单处理、响应效率、知识库命中、满意度、人力节省和 ROI 判断企业 AI POC 是否达到上线标准。"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="工单总量" value={metrics.ticketTotal} helper="POC 评估周期内样本量" icon={Activity} />
        <MetricCard label="AI 自动处理数量" value={metrics.aiResolved} helper="无需人工直接处理或生成草稿" icon={Bot} />
        <MetricCard label="人工介入数量" value={metrics.humanIntervention} helper={`人工介入率 ${humanInterventionRate}%`} icon={Users} />
        <MetricCard label="平均响应时间" value={metrics.avgResponseMinutes} suffix=" 分钟" helper="从提交到首次有效响应" icon={Clock3} />
        <MetricCard label="知识库命中率" value={metrics.knowledgeHitRate} suffix="%" helper="高于 75% 达到上线门槛" icon={SearchCheck} />
        <MetricCard label="用户满意度" value={metrics.userSatisfaction} helper="5 分制，来自试点用户反馈" icon={Handshake} />
        <MetricCard label="预计每月节省人力小时" value={metrics.monthlySavedHours} helper="基于工单量和响应时间估算" icon={Gauge} />
        <MetricCard label="预计 ROI" value={`${metrics.roi}x`} helper="按人力节省和实施成本估算" icon={TrendingUp} />
      </div>

      <Panel title="是否达到上线标准">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm leading-6 text-slate-700">
              判断条件：知识库命中率 &gt; 75%，人工介入率 &lt; 35%，用户满意度 &gt; 4.0。
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              当前：命中率 {metrics.knowledgeHitRate}%，人工介入率 {humanInterventionRate}%，满意度 {metrics.userSatisfaction}。
            </p>
          </div>
          <Badge tone={meetsLaunchStandard ? "green" : "amber"}>{meetsLaunchStandard ? "建议进入试点上线阶段" : "建议继续优化知识库与流程"}</Badge>
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="POC 指标趋势">
          <MetricsTrendChart data={metrics.trend} />
        </Panel>
        <Panel title="工单类别分布">
          <CategoryBarChart data={metrics.categories} />
        </Panel>
        <Panel title="AI 自动处理与人工介入">
          <TicketSplitChart aiResolved={metrics.aiResolved} humanIntervention={metrics.humanIntervention} />
        </Panel>
        <Panel title="顾问式结论">
          <div className="space-y-3 text-sm leading-7 text-slate-700">
            <p>当前 POC 已满足试点上线条件，说明高频知识问答和工单分流具备真实业务价值。</p>
            <p>下一阶段建议接入真实企业知识库、工单系统和飞书开放平台，并增加权限管理、审计日志和数据回流机制。</p>
            <p>上线前需要继续关注知识缺口、人工复核体验和跨部门 SOP 维护责任，避免 AI 系统上线后知识过期。</p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
