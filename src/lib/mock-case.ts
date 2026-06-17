import type { Finding, TimelineEvent } from "./types";
export const demoCase = { id: "demo-commercial-driveway", noticeDate: "June 1, 2026", propertyAddress: "Commercial property, Starkville, MS", recipient: "Notice recipient", department: "Code Enforcement", deadline: "Not confirmed", status: "report_ready" };
export const findings: Finding[] = [
{ allegation: "Driveway work required approval or review before completion.", status: "Citation incomplete", explanation: "The notice describes driveway-related work, but the citation must identify the exact UDC provision that treats the work as new construction, expansion, replacement, site-plan modification, or another regulated activity.", strength: "Medium", citations: ["Section 14: Development Standards", "Section 15: Subdivision Standards"], missingFacts: ["Whether the work changed access geometry", "Whether an approved site plan exists"] },
{ allegation: "The work created a parking, circulation, or drainage compliance issue.", status: "Potentially supported", explanation: "The UDC contains development standards that may be relevant, but the city should connect the alleged condition to measurements, inspection findings, or plan requirements.", strength: "Low", citations: ["Section 14: Development Standards", "Section 16: Environmental"], missingFacts: ["Inspection findings", "Stormwater basis", "Photographs or measurements"] },
{ allegation: "Corrective action is required by a stated deadline.", status: "No citation identified", explanation: "The deadline may be administratively valid, but the reviewed notice information does not yet identify the authority establishing the response period or available next steps.", strength: "Low", citations: [], missingFacts: ["Deadline authority", "Appeal or hearing instructions", "Fine schedule"] }
];
export const clarificationQuestions = [
{ question: "Please identify the specific section and subsection supporting the alleged driveway violation.", why: "A claim-level finding cannot be verified unless the city ties the allegation to an exact provision.", topic: "Citation verification" },
{ question: "Please clarify whether the city considers the work a replacement, expansion, or new installation.", why: "The applicable code topic may change depending on how the work is classified.", topic: "Driveway classification" },
{ question: "Please confirm whether the city determined that the driveway modification altered an approved site plan.", why: "A site-plan basis would require reviewing plan conditions that are outside the public UDC text.", topic: "Approved plans" },
{ question: "Please provide the inspection findings supporting any drainage or stormwater review requirement.", why: "The factual basis affects whether the issue is a construction standard, environmental standard, or unsupported assertion.", topic: "Drainage and stormwater" }
];
export const timeline: TimelineEvent[] = [
{ date: "June 1", type: "Notice issued", detail: "Initial violation notice received." },
{ date: "June 3", type: "Document uploaded", detail: "Notice text uploaded for extraction." },
{ date: "June 3", type: "Extraction confirmed", detail: "Recipient confirmed notice date, address, allegations, and cited sections." },
{ date: "June 3", type: "Report generated", detail: "Initial findings created from public UDC source snapshot." },
{ date: "June 4", type: "Correspondence generated", detail: "Formal clarification request drafted." }
];
export const correspondenceDraft = `I am writing regarding the code violation notice dated ${demoCase.noticeDate} concerning the property located at ${demoCase.propertyAddress}. To ensure that the recipient understands the city's determination and can respond appropriately, please provide written clarification regarding the code provisions, factual findings, and required corrective actions identified below.

Please identify the specific section and subsection supporting the alleged driveway violation, clarify whether the city considers the work a replacement, expansion, or new installation, and provide the inspection findings supporting any drainage, stormwater, parking, or site-plan determination.

Please also confirm in writing the applicable deadline, the authority establishing that deadline, and the next available administrative steps for responding to the notice.`;
