"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/Badge";
import { ExampleButtons } from "@/components/ExampleButtons";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import type { DiagnosisResult } from "@/types";

const examples = [
  "我们公司客服团队每天要处理大量重复问题，员工经常找不到报销制度，销售团队回复客户时需要查很多产品资料，项目经理每周手动整理进度报告。",
  "售后服务部门有很多设备故障咨询，知识分散在产品手册和老师傅经验里。HR 希望提升新员工培训效率，财务希望减少报销退回，管理层希望看到 AI 项目的实际 ROI。"
];

export default function DiagnosisPage() {
  const [content, setContent] = useState(examples[0]);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [mode, setMode] = useState("mock");
  const [loading, setLoading] = useState(false);

  async function runDiagnosis() {
    setLoading(true);
    const response = await fetch("/api/diagnosis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
    const data = (await response.json()) as { mode: string; result: DiagnosisResult };
    setResult(data.result);
    setMode(data.mode);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI Scenario Diagnosis Agent"
        title="AI 场景诊断 Agent"
        description="输入企业客户访谈内容，系统会像咨询顾问一样识别业务痛点、推荐 AI 场景、评估优先级，并给出 POC 技术路线。"
      />

      <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
        <Panel title="客户访谈输入" description="适合放入访谈纪要、需求沟通摘要或业务现状描述。">
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="min-h-56 w-full resize-none rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          />
          <div className="mt-3">
            <ExampleButtons examples={examples} onPick={setContent} />
          </div>
          <button
            type="button"
            onClick={runDiagnosis}
            disabled={loading}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            生成诊断报告
          </button>
        </Panel>

        <div className="space-y-5">
          {result ? (
            <>
              <Panel title="咨询顾问摘要" description={`生成模式：${mode}`}>
                <p className="text-sm leading-7 text-slate-700">{result.consultantSummary}</p>
              </Panel>

              <Panel title="识别出的业务痛点">
                <div className="grid gap-3 md:grid-cols-2">
                  {result.painPoints.map((point) => (
                    <div key={point} className="border-l-2 border-brand-500 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
                      {point}
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="场景优先级矩阵：业务价值 × 落地难度">
                <div className="overflow-hidden rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs text-slate-500">
                      <tr>
                        <th className="px-4 py-3">推荐场景</th>
                        <th className="px-4 py-3">业务痛点</th>
                        <th className="px-4 py-3">价值</th>
                        <th className="px-4 py-3">难度</th>
                        <th className="px-4 py-3">技术方案</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {result.scenarios.map((item) => (
                        <tr key={item.scenario} className="bg-white">
                          <td className="px-4 py-3 font-medium text-slate-900">{item.scenario}</td>
                          <td className="px-4 py-3 text-slate-600">{item.painPoint}</td>
                          <td className="px-4 py-3 text-slate-700">{item.businessValue}</td>
                          <td className="px-4 py-3 text-slate-700">{item.landingDifficulty}</td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1.5">
                              {item.technology.map((tech) => (
                                <Badge key={tech} tone="blue">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              <div className="grid gap-5 lg:grid-cols-2">
                <Panel title="推荐优先 POC 场景">
                  <div className="space-y-2">
                    {result.recommendedPoc.map((item) => (
                      <div key={item} className="flex items-center justify-between border-b border-slate-100 py-2 text-sm">
                        <span className="font-medium text-slate-800">{item}</span>
                        <Badge tone="green">优先验证</Badge>
                      </div>
                    ))}
                  </div>
                </Panel>
                <Panel title="预期收益">
                  <ul className="space-y-2 text-sm leading-6 text-slate-600">
                    {result.expectedBenefits.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Panel>
              </div>
            </>
          ) : (
            <Panel title="等待生成报告">
              <p className="text-sm leading-6 text-slate-500">点击“生成诊断报告”后，这里会展示咨询报告式输出、优先级矩阵和 POC 建议。</p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}
