import { NextResponse } from "next/server";
import { generateMaterialQuestions } from "@/lib/case-store";
export const runtime = "nodejs";
type RouteContext = { params: Promise<{ caseId: string }> };
export async function POST(_request: Request, context: RouteContext) {
  const { caseId } = await context.params;
  const questions = await generateMaterialQuestions(caseId);
  if (!questions) return NextResponse.json({ error: "Case not found." }, { status: 404 });
  return NextResponse.json({ questions });
}
