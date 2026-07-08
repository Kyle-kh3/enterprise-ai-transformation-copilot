import { NextResponse } from "next/server";
import { getTickets } from "@/lib/data";
import { analyzeTicket } from "@/lib/mock-agent";

export async function GET() {
  return NextResponse.json(getTickets());
}

export async function POST(request: Request) {
  const { description } = (await request.json()) as { description?: string };

  if (!description?.trim()) {
    return NextResponse.json({ error: "请输入工单内容。" }, { status: 400 });
  }

  return NextResponse.json(analyzeTicket(description));
}
