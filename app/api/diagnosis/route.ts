import { NextResponse } from "next/server";
import { diagnoseInterview } from "@/lib/mock-agent";
import { generateWithLlm, isRealLlmEnabled } from "@/lib/llm";

export async function POST(request: Request) {
  const { content } = (await request.json()) as { content?: string };

  if (!content?.trim()) {
    return NextResponse.json({ error: "请输入企业客户访谈内容。" }, { status: 400 });
  }

  const mockResult = diagnoseInterview(content);

  if (!isRealLlmEnabled()) {
    return NextResponse.json({ mode: "mock", result: mockResult });
  }

  try {
    const llmSummary = await generateWithLlm([
      {
        role: "system",
        content: "你是企业 AI 转型顾问，请基于访谈内容输出咨询报告摘要，重点包括业务痛点、POC 优先级、AI 技术方案和预期收益。"
      },
      { role: "user", content }
    ]);
    return NextResponse.json({ mode: "real-llm", result: { ...mockResult, consultantSummary: llmSummary || mockResult.consultantSummary } });
  } catch {
    return NextResponse.json({ mode: "mock-fallback", result: mockResult });
  }
}
