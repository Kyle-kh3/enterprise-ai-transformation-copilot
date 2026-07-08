"use client";

import { Loader2, Search } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/Badge";
import { ExampleButtons } from "@/components/ExampleButtons";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import type { RagResult } from "@/types";

const examples = [
  "客户问产品是否支持私有化部署，应该怎么回复？",
  "差旅报销需要哪些材料？",
  "新员工入职第一周需要完成哪些事项？",
  "如果项目延期，项目经理应该如何升级风险？",
  "公司是否支持海外股票期权激励？"
];

export default function RagPage() {
  const [query, setQuery] = useState(examples[0]);
  const [result, setResult] = useState<RagResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function ask() {
    setLoading(true);
    const response = await fetch("/api/rag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    });
    const data = (await response.json()) as RagResult;
    setResult(data);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Enterprise Knowledge RAG"
        title="企业知识库 RAG 问答"
        description="基于报销政策、HR 入职手册、产品 FAQ、销售 SOP、客服话术和项目管理制度进行轻量级本地检索，并展示引用来源和相关片段。"
      />

      <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
        <Panel title="输入业务问题" description="回答会基于知识库，不覆盖的问题会返回知识缺口建议。">
          <textarea
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-40 w-full resize-none rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          />
          <div className="mt-3">
            <ExampleButtons examples={examples} onPick={setQuery} />
          </div>
          <button
            type="button"
            onClick={ask}
            disabled={loading}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            检索并回答
          </button>
        </Panel>

        <div className="space-y-5">
          {result ? (
            <>
              <Panel title={result.hasAnswer ? "RAG 回答" : "知识库未覆盖"}>
                <p className="text-sm leading-7 text-slate-700">{result.answer}</p>
                {result.gapSuggestion ? <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-800">{result.gapSuggestion}</p> : null}
              </Panel>

              <Panel title="引用来源">
                {result.citations.length ? (
                  <div className="flex flex-wrap gap-2">
                    {result.citations.map((citation) => (
                      <Badge key={citation} tone="green">
                        来源：{citation}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">暂无可信引用来源。</p>
                )}
              </Panel>

              <Panel title="检索到的相关文档片段">
                <div className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200">
                  {result.snippets.map((snippet) => (
                    <div key={`${snippet.source}-${snippet.score}`} className="bg-white p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-medium text-slate-900">{snippet.title}</p>
                          <p className="mt-1 text-xs text-slate-500">{snippet.source}</p>
                        </div>
                        <Badge tone="blue">score {snippet.score}</Badge>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{snippet.content}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            </>
          ) : (
            <Panel title="等待检索">
              <p className="text-sm leading-6 text-slate-500">选择一个示例问题，查看系统如何给出带来源的企业知识库回答。</p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}
