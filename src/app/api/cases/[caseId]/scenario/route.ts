import { NextResponse } from "next/server";
import { saveScenario } from "@/lib/case-store";
export const runtime = "nodejs";
type RouteContext = { params: Promise<{ caseId: string }> };
export async function POST(request: Request, context: RouteContext) {
  const { caseId } = await context.params;
  const scenario = await request.json().catch(() => null);
  if (!scenario) return NextResponse.json({ error: "Scenario is required." }, { status: 400 });
  const reviewCase = await saveScenario(caseId, scenario);
  if (!reviewCase) return NextResponse.json({ error: "Case not found." }, { status: 404 });
  return NextResponse.json({ case: reviewCase });
}
