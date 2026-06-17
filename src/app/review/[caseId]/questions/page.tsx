import { AppShell } from "@/components/AppShell";
import { QuestionList } from "@/components/QuestionList";
import { SourcePanel } from "@/components/SourcePanel";
import { getCase } from "@/lib/case-store";
type PageProps = { params: Promise<{ caseId: string }> };
export default async function QuestionsPage({ params }: PageProps){
  const { caseId } = await params;
  const reviewCase = caseId === "demo" ? null : await getCase(caseId);
  return <AppShell><div className="grid two"><section className="panel"><div className="panel-header"><h2>Material Follow-Up Questions</h2><span className="badge">Max 6</span></div><div className="panel-body stack">{reviewCase?.questions?.length ? reviewCase.questions.map((item)=><article className="finding" key={item.id}><div className="meta-row"><span className="badge">{item.topic}</span></div><h3>{item.question}</h3><p>{item.why}</p></article>) : <QuestionList/>}</div></section><SourcePanel query="driveway site plan permit stormwater"/></div></AppShell>;
}
