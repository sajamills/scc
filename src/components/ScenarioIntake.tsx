"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";

type ScenarioInput = { workPerformed:string; performedBy:string; timing:string; workStatus:string; approvalRequested:string; permitOrSitePlan:string; cityCommunications:string; disputedFacts:string };
const fields: Array<[keyof ScenarioInput,string,string]> = [
  ["workPerformed","What work was performed?","Describe the driveway, access, parking, drainage, sign, or property work."],
  ["performedBy","Who performed it?","Owner, tenant, contractor, prior owner, unknown."],
  ["timing","When did it occur?","Approximate dates or sequence."],
  ["workStatus","Is work ongoing or complete?","Ongoing, complete, paused, unknown."],
  ["approvalRequested","Was city approval requested?","Summarize staff communications or approval attempts."],
  ["permitOrSitePlan","Was there a permit or site plan?","Permit number, approved plan, no known permit, unknown."],
  ["cityCommunications","What did city staff communicate?","Before or after work."],
  ["disputedFacts","Which facts are disputed?","Separate disputed facts from citation concerns."],
];
export function ScenarioIntake({ caseId }: { caseId: string }) {
  const router = useRouter();
  const [scenario, setScenario] = useState<ScenarioInput>({ workPerformed:"", performedBy:"", timing:"", workStatus:"", approvalRequested:"", permitOrSitePlan:"", cityCommunications:"", disputedFacts:"" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string|null>(null);
  function setField(field:keyof ScenarioInput, value:string){ setScenario((current)=>({...current,[field]:value})); }
  async function submit(){ setError(null); setIsSubmitting(true); try {
    const scenarioResponse = await fetch(`/api/cases/${caseId}/scenario`, { method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify(scenario) });
    if(!scenarioResponse.ok) throw new Error((await scenarioResponse.json()).error ?? "Unable to save scenario.");
    const questionResponse = await fetch(`/api/cases/${caseId}/questions`, { method:"POST" });
    if(!questionResponse.ok) throw new Error((await questionResponse.json()).error ?? "Unable to generate questions.");
    router.push(`/review/${caseId}/questions`);
  } catch(err) { setError(err instanceof Error ? err.message : "Something went wrong."); } finally { setIsSubmitting(false); } }
  return <section className="panel"><div className="panel-header"><h2>Underlying Situation</h2><span className="badge">User statement facts</span></div><div className="panel-body stack"><div className="grid two">{fields.map(([field,label,placeholder])=><div className="field" key={field}><label>{label}</label><textarea value={scenario[field]} onChange={(event)=>setField(field,event.target.value)} placeholder={placeholder}/></div>)}</div><div className="finding"><span className="badge">Fact source labels</span><p>These entries are stored as User statement facts. Later notice text, city responses, official sources, AI inferences, and unknown facts stay separately labeled.</p></div>{error&&<div className="badge status" role="alert">{error}</div>}<button className="button primary" onClick={submit} disabled={isSubmitting} type="button">{isSubmitting?<Loader2 size={16}/>:<Save size={16}/>}Save scenario and generate questions</button></div></section>;
}
