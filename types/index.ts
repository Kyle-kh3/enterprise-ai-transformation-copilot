export type KnowledgeDocument = {
  id: string;
  category: string;
  title: string;
  source: string;
  content: string;
  tags: string[];
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  category: "技术支持" | "客服" | "财务" | "HR" | "销售";
  priority: "高" | "中" | "低";
  assigneeRole: string;
  status: "新建" | "AI 已分类" | "待人工确认" | "处理中" | "已解决";
  needsEscalation: boolean;
  createdAt: string;
};

export type ProjectTask = {
  id: string;
  project: string;
  owner: string;
  status: "已完成" | "进行中" | "延期风险" | "待客户确认";
  progress: number;
  thisWeek: string[];
  risks: string[];
  nextWeek: string[];
  customerInputs: string[];
};

export type ScenarioRecommendation = {
  scenario: string;
  painPoint: string;
  businessValue: number;
  landingDifficulty: number;
  technology: string[];
  expectedBenefit: string;
};

export type DiagnosisResult = {
  painPoints: string[];
  scenarios: ScenarioRecommendation[];
  recommendedPoc: string[];
  technologyPlan: {
    rag: string[];
    agent: string[];
    workflow: string[];
    dashboard: string[];
  };
  expectedBenefits: string[];
  consultantSummary: string;
};

export type RagResult = {
  answer: string;
  citations: string[];
  snippets: Array<{
    title: string;
    source: string;
    content: string;
    score: number;
  }>;
  hasAnswer: boolean;
  gapSuggestion?: string;
};

export type Metrics = {
  knowledgeHitRate: number;
  ticketAutoRoutingRate: number;
  responseTimeSaved: number;
  humanInterventionDrop: number;
  ticketTotal: number;
  aiResolved: number;
  humanIntervention: number;
  avgResponseMinutes: number;
  userSatisfaction: number;
  monthlySavedHours: number;
  roi: number;
  trend: Array<{
    week: string;
    hitRate: number;
    autoResolved: number;
    satisfaction: number;
  }>;
  categories: Array<{
    name: string;
    count: number;
  }>;
};
