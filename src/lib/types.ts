export type FindingStatus = "Supported by cited source" | "Potentially supported" | "Citation mismatch" | "Citation incomplete" | "No citation identified" | "Conflicting sources" | "Outside available sources" | "Unable to determine";
export type TimelineEvent = { date: string; type: string; detail: string };
export type Finding = { allegation: string; status: FindingStatus; explanation: string; strength: "High" | "Medium" | "Low"; citations: string[]; missingFacts: string[] };
