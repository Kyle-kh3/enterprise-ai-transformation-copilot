import { getKnowledgeBase } from "@/lib/data";
import type { RagResult } from "@/types";

const queryExpansions: Record<string, string[]> = {
  部署: ["私有化部署", "专有云", "数据隔离"],
  报销: ["差旅", "发票", "费用", "审批"],
  入职: ["新员工", "第一周", "培训", "权限"],
  延期: ["项目延期", "风险", "升级", "里程碑"],
  API: ["权限", "403", "Token", "排查"],
  客户: ["销售", "客服", "客户回复"]
};

function expandQuery(query: string) {
  const expanded = new Set([query]);
  Object.entries(queryExpansions).forEach(([key, values]) => {
    if (query.includes(key)) values.forEach((value) => expanded.add(value));
  });
  return Array.from(expanded);
}

function scoreDocument(query: string, docText: string, tags: string[]) {
  const terms = expandQuery(query);
  let score = 0;

  tags.forEach((tag) => {
    if (query.includes(tag)) score += 10;
    if (terms.some((term) => tag.includes(term) || term.includes(tag))) score += 4;
  });

  terms.forEach((term) => {
    if (term.length > 1 && docText.includes(term)) score += 5;
  });

  Array.from(query).forEach((char) => {
    if (/[\u4e00-\u9fa5A-Za-z0-9]/.test(char) && docText.includes(char)) score += 0.15;
  });

  return Math.round(score * 10) / 10;
}

export function retrieveKnowledge(query: string, limit = 3) {
  return getKnowledgeBase()
    .map((doc) => {
      const searchableText = `${doc.category} ${doc.title} ${doc.source} ${doc.content} ${doc.tags.join(" ")}`;
      return { doc, score: scoreDocument(query, searchableText, doc.tags) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function answerWithRag(query: string): RagResult {
  const matches = retrieveKnowledge(query, 4);
  const confidentMatches = matches.filter((item) => item.score >= 4);

  if (!confidentMatches.length) {
    return {
      answer: "当前知识库未覆盖该问题。建议先由业务负责人补充制度、SOP 或历史案例，再进入可回答范围。",
      citations: [],
      snippets: matches.map(({ doc, score }) => ({
        title: doc.title,
        source: doc.source,
        content: doc.content,
        score
      })),
      hasAnswer: false,
      gapSuggestion: `知识缺口建议：为“${query}”补充标准处理口径、适用边界、责任角色、审批路径和示例问答。`
    };
  }

  const primary = confidentMatches[0].doc;
  const citations = confidentMatches.slice(0, 3).map((item) => item.doc.source);
  const answer = buildAnswer(query, primary.category, confidentMatches.map((item) => item.doc.content));

  return {
    answer,
    citations,
    snippets: confidentMatches.map(({ doc, score }) => ({
      title: doc.title,
      source: doc.source,
      content: doc.content,
      score
    })),
    hasAnswer: true
  };
}

function buildAnswer(query: string, category: string, contents: string[]) {
  if (query.includes("私有化") || query.includes("部署")) {
    return "建议回复客户：产品支持公有云、专有云和私有化部署。为确保方案匹配客户的数据合规、审计和 IT 环境要求，销售应先确认客户行业、用户规模、数据隔离要求和现有部署环境，再预约解决方案顾问进行技术澄清和报价评估。";
  }

  if (query.includes("报销") || query.includes("差旅")) {
    return "差旅报销通常需要提交已审批的出差申请、行程单、交通票据、住宿发票和费用明细表。单笔超过 500 元的费用建议补充业务说明，跨城市差旅需注明客户或项目名称，并在费用发生后 30 个自然日内提交。";
  }

  if (query.includes("入职") || query.includes("新员工")) {
    return "新员工入职第一周应完成账号开通、信息安全培训、直属上级 1:1、岗位目标确认、企业通讯录加入、常用系统权限申请和试用期目标文档签署。";
  }

  if (query.includes("延期") || query.includes("风险")) {
    return "如果关键里程碑预计延期超过 3 个工作日，项目经理需要在 24 小时内提交风险说明，明确影响范围、原因、补救计划和需要客户决策的事项，并升级至项目 Sponsor。";
  }

  if (query.includes("API") || query.includes("权限")) {
    return "API 调用失败时应先确认错误码、调用时间、应用 ID、接口路径和权限范围。若错误码为 403，应优先检查应用权限、租户授权和 Token 有效期，并同步技术支持处理。";
  }

  return `根据${category}知识库，建议按以下依据处理：${contents.slice(0, 2).join(" ")}`;
}
