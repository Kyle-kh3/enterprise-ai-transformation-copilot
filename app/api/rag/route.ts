import { NextResponse } from "next/server";
import { answerWithRag } from "@/lib/rag";

export async function POST(request: Request) {
  const { query } = (await request.json()) as { query?: string };

  if (!query?.trim()) {
    return NextResponse.json({ error: "请输入知识库问题。" }, { status: 400 });
  }

  return NextResponse.json(answerWithRag(query));
}
