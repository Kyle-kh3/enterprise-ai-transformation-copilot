# Enterprise AI Transformation Copilot｜企业 AI 转型 POC 工作台

一个面向求职作品集展示的企业 AI 转型顾问 Demo。项目模拟企业把客服、HR、财务报销、销售 SOP、项目管理等高频业务场景接入 AI Agent / RAG / Workflow，并通过 Dashboard 判断 POC 是否具备试点上线价值。

## 1. 项目介绍

本项目不是普通 Chatbot，而是一个“企业 AI 转型 POC 工作台”。它覆盖从客户访谈诊断、AI 场景识别、知识库问答、工单 Workflow、项目周报生成，到效果评估和规模化推广建议的完整闭环。

核心目标：

- 识别企业高价值 AI 场景
- 将内部制度、SOP、FAQ 转化为可引用的 RAG 回答
- 用 Agent 和 Workflow 承接真实业务流程
- 用数据评估 POC 是否值得上线
- 展示企业 AI 应用落地的产品化思维

## 2. 为什么这个项目匹配「企业 AI 转型顾问 - 飞书」

飞书企业 AI 转型顾问需要理解客户业务、识别 AI 机会、设计 POC、推动跨团队落地，并用指标证明价值。本项目正好模拟这条工作链路：

- 需求诊断：从企业访谈中识别痛点和优先级
- 方案设计：将场景拆解为 RAG、Agent、Workflow 和 Dashboard
- POC 搭建：用可交互 Web Demo 快速验证业务流程
- 交付管理：自动生成企业 AI 转型项目周报
- 效果评估：用命中率、自动处理率、人工介入率、满意度和 ROI 支撑上线判断
- 规模化思维：预留飞书开放平台、多维表格、企业知识库和工单系统集成方向

## 3. 功能模块

### 首页 Dashboard

- 展示项目定位和核心指标
- 展示企业 AI 转型流程：需求诊断 → 场景优先级评估 → POC 设计 → Agent/RAG/Workflow 搭建 → 效果评估 → 规模化推广

### AI 场景诊断 Agent

- 输入客户访谈内容
- 输出业务痛点、推荐 AI 场景、优先级矩阵、优先 POC 场景、技术方案和预期收益
- 输出风格偏咨询顾问报告

### 企业知识库 RAG 问答

- 内置报销政策、HR 入职手册、产品 FAQ、销售 SOP、客服话术、项目管理制度
- 基于本地轻量检索生成答案
- 展示引用来源和相关文档片段
- 知识库未覆盖时输出知识缺口建议

### 工单 Workflow

- 自动分类：技术支持 / 客服 / 财务 / HR / 销售
- 自动判断优先级、人工升级、推荐处理人
- 自动生成初步回复和 action items
- 展示工单状态流转：新建 → AI 已分类 → 待人工确认 → 处理中 → 已解决

### 项目周报 Agent

- 基于模拟项目任务数据生成企业 AI 转型周报
- 覆盖本周完成、延期风险、关键问题、下周计划、客户配合事项和管理层摘要

### 效果评估 Dashboard

- 展示工单总量、AI 自动处理、人工介入、响应时间、知识库命中率、满意度、人力节省和 ROI
- 使用 Recharts 展示趋势图、柱状图和占比图
- 自动判断是否达到上线标准

### 作品集展示页

- `/portfolio` 页面用于投递岗位
- 包含项目背景、岗位匹配度、业务场景、技术架构、截图区域、Demo 步骤、方法论和能力映射

## 4. 技术架构

- Frontend：Next.js + TypeScript + Tailwind CSS
- UI：企业 SaaS 风格，白底、浅灰、蓝色强调
- Backend：Next.js API Routes
- LLM：默认 Mock LLM，支持无 API Key 完整演示
- Real LLM：预留 OpenAI / DeepSeek API，通过环境变量切换
- RAG：本地 JSON 知识库轻量检索，回答带引用来源
- Charts：Recharts
- Deployment：Vercel

## 5. 本地运行方式

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

默认不需要任何 API Key。

## 6. 部署到 Vercel 方式

1. 将项目上传到 GitHub。
2. 登录 Vercel，选择该仓库。
3. Framework Preset 选择 Next.js。
4. 不配置环境变量也可以运行 Mock Demo。
5. 如需真实 LLM，在 Vercel Environment Variables 中配置：

```text
LLM_MODE=openai
OPENAI_API_KEY=sk-xxx
OPENAI_MODEL=gpt-4o-mini
```

或：

```text
LLM_MODE=deepseek
DEEPSEEK_API_KEY=sk-xxx
DEEPSEEK_MODEL=deepseek-chat
```

## 7. Demo 使用步骤

1. 首页查看项目定位、指标和企业 AI 转型流程。
2. 进入“场景诊断 Agent”，输入客户访谈内容，生成咨询报告。
3. 进入“知识库 RAG”，提问并查看引用来源。
4. 进入“工单 Workflow”，提交一条工单，查看分类、升级和状态流转。
5. 进入“项目周报 Agent”，查看面向客户的项目周报。
6. 进入“效果评估”，查看 POC 是否达到上线标准。
7. 进入 `/portfolio`，将该页作为作品集介绍页展示给 HR 和面试官。

## 8. 作品集投递描述文案

我从 0 到 1 开发了一个企业 AI 转型 POC 工作台，模拟企业将客服、HR、财务、销售 SOP 和项目管理接入 RAG、Agent 与 Workflow 的全过程。项目覆盖客户需求诊断、AI 场景优先级评估、知识库引用问答、工单自动分流、项目周报生成和效果评估 Dashboard，默认使用 Mock LLM，可无 Key 完整演示，并预留 OpenAI / DeepSeek 接口。该项目用于展示我对企业 AI 落地、POC 快速搭建、项目交付和业务价值评估的理解。

## 9. 后续可扩展方向

- 接入飞书开放平台
- 接入飞书多维表格
- 接入企业知识库
- 接入工单系统
- 接入真实 LLM API
- 增加权限管理与审计日志

## 数据文件

项目内置模拟数据位于 `/data`：

- `knowledge_base.json`
- `tickets.json`
- `projects.json`
- `interview_notes.json`
- `metrics.json`

## 环境变量

参考 `.env.example`。

默认：

```text
LLM_MODE=mock
```

真实模型：

```text
LLM_MODE=openai
OPENAI_API_KEY=sk-xxx
```

或：

```text
LLM_MODE=deepseek
DEEPSEEK_API_KEY=sk-xxx
```
