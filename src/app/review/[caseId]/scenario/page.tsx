import { AppShell } from "@/components/AppShell";
import { ScenarioIntake } from "@/components/ScenarioIntake";
type PageProps = { params: Promise<{ caseId: string }> };
export default async function ScenarioPage({ params }: PageProps){ const { caseId } = await params; return <AppShell><ScenarioIntake caseId={caseId}/></AppShell>; }
