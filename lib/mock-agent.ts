import { getProjects } from "@/lib/data";
import type { DiagnosisResult, ProjectTask, Ticket } from "@/types";

export function diagnoseInterview(content: string): DiagnosisResult {
  const scenarios = [
    {
      scenario: "客服知识库 RAG 助手",
      painPoint: "客服重复问题占比高，知识检索和回复口径不一致。",
      businessValue: includesAny(content, ["客服", "重复", "客户"]) ? 92 : 78,
      landingDifficulty: 42,
      technology: ["RAG", "Workflow", "Dashboard"],
      expectedBenefit: "减少重复咨询处理时间，提升首响速度和知识复用率。"
    },
    {
      scenario: "财务报销 Agent",
      painPoint: "员工找不到制度，财务退回率高，报销材料靠人工解释。",
      businessValue: includesAny(content, ["报销", "财务", "制度"]) ? 86 : 70,
      landingDifficulty: 50,
      technology: ["RAG", "Agent", "Workflow"],
      expectedBenefit: "自动解释报销政策，提前检查材料缺口，降低退回率。"
    },
    {
      scenario: "销售 SOP 助手",
      painPoint: "销售回复客户时需要跨文档查找产品资料，售前话术不稳定。",
      businessValue: includesAny(content, ["销售", "产品", "客户"]) ? 88 : 72,
      landingDifficulty: 45,
      technology: ["RAG", "Agent"],
      expectedBenefit: "沉淀标准回复口径，缩短销售准备时间，提高客户响应质量。"
    },
    {
      scenario: "项目周报 Agent",
      painPoint: "项目经理手工汇总进度，风险升级和管理层摘要不够及时。",
      businessValue: includesAny(content, ["项目", "周报", "进度"]) ? 82 : 66,
      landingDifficulty: 38,
      technology: ["Agent", "Workflow", "Dashboard"],
      expectedBenefit: "自动生成周报和风险提示，让项目状态更透明。"
    },
    {
      scenario: "HR 入职知识库助手",
      painPoint: "新员工常见问题分散在手册、群消息和口头经验中。",
      businessValue: includesAny(content, ["HR", "员工", "入职"]) ? 80 : 64,
      landingDifficulty: 35,
      technology: ["RAG", "Workflow"],
      expectedBenefit: "提升入职体验，减少 HRBP 重复答疑。"
    }
  ].sort((a, b) => b.businessValue - a.businessValue);

  return {
    painPoints: extractPainPoints(content),
    scenarios,
    recommendedPoc: scenarios
      .filter((item) => item.businessValue >= 82 && item.landingDifficulty <= 50)
      .slice(0, 3)
      .map((item) => item.scenario),
    technologyPlan: {
      rag: ["将 SOP、FAQ、制度、产品手册切分为可引用知识片段", "建立低成本本地检索，后续可替换企业知识库向量检索"],
      agent: ["把诊断、回复生成、周报生成抽象成可审计 Agent 任务", "输出结构化结果，便于人工复核"],
      workflow: ["对工单进行自动分类、优先级判断、升级判断和 action items 生成", "保留待人工确认节点，适合企业渐进上线"],
      dashboard: ["以命中率、自动处理率、人工介入率、满意度和 ROI 判断 POC 是否进入试点"]
    },
    expectedBenefits: [
      "预计将高频重复问答处理时间降低 40% 以上",
      "将知识查找从人工翻文档变为带引用的可追溯回答",
      "让 AI 项目从功能演示转向可量化的业务价值验证",
      "通过人工确认节点降低企业上线初期风险"
    ],
    consultantSummary:
      "建议优先选择知识边界清晰、数据可获得、业务频次高的场景作为 POC 起点。客服 RAG、财务报销 Agent 和销售 SOP 助手具备较高价值和可控落地难度，可在 2 到 4 周内完成验证，并用效果 Dashboard 支撑后续规模化推广决策。"
  };
}

export function analyzeTicket(description: string) {
  const category = classifyTicket(description);
  const priority = description.includes("今天") || description.includes("失败") || description.includes("投诉") ? "高" : description.includes("咨询") ? "中" : "低";
  const needsEscalation = priority === "高" || description.includes("延期") || description.includes("权限");
  const assigneeRole = getAssigneeRole(category, needsEscalation);
  const id = `T-${Math.floor(1000 + Math.random() * 9000)}`;

  const ticket: Ticket = {
    id,
    title: summarizeTicket(description),
    description,
    category,
    priority,
    assigneeRole,
    status: "AI 已分类",
    needsEscalation,
    createdAt: new Date().toISOString()
  };

  return {
    ticket,
    initialReply: buildInitialReply(category, priority),
    actionItems: buildActionItems(category, needsEscalation)
  };
}

export function generateWeeklyReport(projects: ProjectTask[] = getProjects()) {
  const completed = projects.flatMap((project) => project.thisWeek.map((item) => `${project.project}：${item}`));
  const risks = projects.flatMap((project) => project.risks.map((risk) => `${project.project}：${risk}`));
  const nextWeek = projects.flatMap((project) => project.nextWeek.map((item) => `${project.project}：${item}`));
  const customerInputs = projects.flatMap((project) => project.customerInputs.map((item) => `${project.project}：${item}`));
  const avgProgress = Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / projects.length);

  return {
    executiveSummary: `本周企业 AI 转型 POC 整体推进至 ${avgProgress}%。AI 客服、HR 知识库和销售 SOP 助手已形成可演示能力，财务报销 Agent 受费用科目规则影响存在延期风险。建议下周聚焦真实业务数据回放、客户权限确认和验收指标对齐。`,
    completed,
    risks: risks.length ? risks : ["暂无重大延期风险。"],
    keyIssues: [
      "跨部门知识文档格式不统一，影响 RAG 片段质量。",
      "部分规则仍停留在线下表格，需确认系统化维护方式。",
      "POC 上线前需明确人工确认和审计日志要求。"
    ],
    nextWeek,
    customerInputs,
    managementSummary: "当前 POC 已证明高频知识问答、工单分流和项目周报自动化具备可落地价值。若下周完成真实数据回放并达到命中率和人工介入率目标，可建议进入小范围试点上线。"
  };
}

function extractPainPoints(content: string) {
  const points = [
    includesAny(content, ["客服", "重复"]) && "客服团队被重复问题占用，缺少自动分流和标准回复。",
    includesAny(content, ["报销", "制度", "财务"]) && "制度知识分散，员工自助查询效率低，财务解释成本高。",
    includesAny(content, ["销售", "产品", "资料"]) && "销售需要跨文档查找资料，客户回复质量依赖个人经验。",
    includesAny(content, ["项目", "周报", "进度"]) && "项目进度汇总依赖人工，风险升级不够结构化。",
    includesAny(content, ["HR", "员工", "入职"]) && "HR 高频答疑占用业务伙伴时间，新员工体验不稳定。"
  ].filter(Boolean) as string[];

  return points.length ? points : ["业务知识分散在多个系统和文档中，缺少统一的 AI 助手入口。"];
}

function includesAny(content: string, words: string[]) {
  return words.some((word) => content.toLowerCase().includes(word.toLowerCase()));
}

function classifyTicket(description: string): Ticket["category"] {
  if (includesAny(description, ["API", "权限", "错误码", "调用", "失败"])) return "技术支持";
  if (includesAny(description, ["报销", "发票", "费用", "财务"])) return "财务";
  if (includesAny(description, ["入职", "员工", "薪资", "假勤"])) return "HR";
  if (includesAny(description, ["客户", "报价", "合同", "销售", "私有化"])) return "销售";
  return "客服";
}

function getAssigneeRole(category: Ticket["category"], needsEscalation: boolean) {
  const roles = {
    技术支持: needsEscalation ? "高级技术支持工程师" : "技术支持工程师",
    客服: "客户服务专员",
    财务: "财务共享服务专员",
    HR: "HRBP",
    销售: "解决方案顾问"
  };
  return roles[category];
}

function summarizeTicket(description: string) {
  if (description.includes("API")) return "API 调用失败处理";
  if (description.includes("报销")) return "报销政策咨询";
  if (description.includes("入职")) return "入职事项咨询";
  if (description.includes("私有化")) return "私有化部署咨询";
  return description.slice(0, 18);
}

function buildInitialReply(category: Ticket["category"], priority: Ticket["priority"]) {
  return `已收到该${category}工单，AI 已完成初步分类，当前优先级为${priority}。我们会先补充关键信息并同步推荐处理人，涉及紧急影响时将进入人工升级流程。`;
}

function buildActionItems(category: Ticket["category"], needsEscalation: boolean) {
  const base = {
    技术支持: ["收集错误码、调用时间、应用 ID 和接口路径", "检查权限范围、租户授权和 Token 有效期", "回填排查结论到知识库"],
    客服: ["确认客户问题类型", "匹配标准话术", "记录未覆盖问题"],
    财务: ["确认费用类型和发生时间", "核对发票、审批单和项目编码", "提示员工补齐缺失材料"],
    HR: ["确认员工身份和所属部门", "匹配入职或假勤制度", "必要时转 HRBP 复核"],
    销售: ["确认客户行业、规模和部署要求", "匹配销售 SOP 回复模板", "预约解决方案顾问澄清"]
  };

  return needsEscalation ? [...base[category], "同步负责人进行人工确认和 SLA 跟进"] : base[category];
}
