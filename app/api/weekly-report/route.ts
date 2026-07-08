import { NextResponse } from "next/server";
import { generateWeeklyReport } from "@/lib/mock-agent";

export async function GET() {
  return NextResponse.json(generateWeeklyReport());
}
