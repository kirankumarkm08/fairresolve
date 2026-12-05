// Content drawn from the research blueprint (verified revision, 30 Sep 2026).
// Route rules are illustrative product rules; the advocate sets the operative list.

export const screeningRoutes = [
  { id: "direct", label: "Direct negotiation", tone: "go", d: "Both sides can likely settle by exchanging offers in a shared space, without a third person." },
  { id: "assisted", label: "Negotiation with a neutral", tone: "go", d: "Talks may need an independent facilitator to help both sides communicate." },
  { id: "public", label: "Use a public route first", tone: "redirect", d: "A free government or regulated channel (for example a helpline or ombudsman) should be used first. We point you to it." },
  { id: "lawyer", label: "Needs a lawyer or court", tone: "stop", d: "The matter needs legal representation or urgent court relief. We do not take it on and suggest you get legal help." },
  { id: "excluded", label: "Not suitable", tone: "stop", d: "Out of scope — for example criminal allegations, safety emergencies, matters already decided, or an active case elsewhere." },
] as const;

export const screeningInputs = [
  "Type of dispute and who is involved",
  "Transaction date, place and value band",
  "What remedy you want",
  "Earlier complaint reference, if any",
  "Contract or clause, if any",
  "Any pending court or regulator matter",
  "Language and accessibility needs",
];

export const closureLabels = [
  { label: "Settled — signed", d: "Both sides signed the same final terms. The promised action has not happened yet." },
  { label: "Performed", d: "The payment, refund, replacement or other remedy is evidenced as done." },
  { label: "Breached", d: "Terms were signed but not carried out on time. This is not resolved." },
  { label: "Declined", d: "The other party chose not to take part. That is their right." },
  { label: "No response", d: "The invitation got no reply within the time window." },
  { label: "Withdrawn", d: "A party left the process. Either side may do this at any time." },
  { label: "Ineligible", d: "Screening found the case unsuitable for this process." },
  { label: "Escalated", d: "The case moved to a public route, court or other forum." },
] as const;

export const respondentQuestions = [
  { q: "Who started this?", a: "The invitation names the person or business that raised the issue, and the independent operator running the process." },
  { q: "Who pays?", a: "The invitation states who pays any fee. In enterprise pilots this is usually the business, not you." },
  { q: "Why was I contacted?", a: "It explains the dispute, where your contact details came from and why you are named." },
  { q: "What can I do?", a: "Review the case, correct details, add documents, make or answer offers, ask for a neutral, ask for more time or another language." },
  { q: "How do I decline?", a: "Every screen offers a clear decline option. Declining carries no penalty from us and keeps every legal route open." },
  { q: "Who sees what I send?", a: "Only the parties and, if chosen, the facilitator. Private session notes stay restricted." },
];

export const respondentRights = [
  "Opening the invitation is not consent. Agreeing to the process is a separate, explicit step.",
  "Agreeing to the process is not agreeing to the claim.",
  "Wrong person? You can correct your identity before any sensitive evidence is shown.",
  "You can object to a facilitator if you see a conflict.",
  "You can still use a court, ombudsman, consumer commission or other remedy.",
];

export const enterpriseSteps = [
  { t: "Business submits the case", who: "Business manager", d: "Choose the right dispute template, attach transaction evidence and complaint history, name the proposed remedy and confirm support steps already tried." },
  { t: "Case manager screens", who: "Case manager", d: "Check conflicts, eligibility, fit, missing records and whether a free public route must be disclosed. The decision and reviewer are recorded." },
  { t: "Customer is invited", who: "Customer", d: "A neutral invitation is sent. Delivery is logged, but delivery is never treated as consent." },
  { t: "Secure entry", who: "Customer", d: "The customer verifies with a one-time code and sees a summary, evidence list and a chance to correct or add material." },
  { t: "Voluntary negotiation", who: "Both parties", d: "Either side can propose, accept, counter or pause. Offers show amounts, dates and what happens if terms are not met." },
  { t: "Facilitation, if chosen", who: "Neutral", d: "An independent facilitator gets a limited case file after conflict disclosure and both parties' acceptance." },
  { t: "Outcome and performance", who: "Parties + case manager", d: "Agreed obligations are tracked until the remedy is evidenced. Signed is not performed." },
];

export const submissionChecklist = [
  "Correct dispute template / category",
  "Customer contact (validated, no duplicates)",
  "Transaction evidence and complaint history",
  "Proposed remedy",
  "Confirmation that normal support was tried",
  "Only the data the process needs — no extra sensitive fields",
];

export const invitationMustInclude = [
  "Name of the business",
  "Independent operator running the process",
  "Purpose and where the data came from",
  "How the process works and the time window",
  "Fees, including who pays",
  "Privacy summary",
  "Free public alternatives",
  "Support channel",
  "A clear option to decline",
];

export const caseManagerDoes = [
  "Validates cases and repairs wrong contact details",
  "Approves data source and invitation wording for enterprise referrals",
  "Tracks deadlines and handles exceptions",
  "Explains the process to both sides",
  "Follows up when signed terms are not carried out",
];
export const caseManagerDoesNot = [
  "Give legal advice to either side",
  "Silently change an offer",
  "Decide who is right",
];

// Public figures. Different populations, dates and definitions — never add them up.
export const publicFigures = [
  { value: "12 lakh+", label: "complaints resolved annually", source: "National Consumer Helpline (Govt. of India)", period: "Annual, as stated by the government" },
  { value: "2.96 lakh", label: "complaints received by RBI Ombudsman offices", source: "Reserve Bank of India", period: "FY 2024-25" },
  { value: "2,57,790", label: "grievances on Bima Bharosa", source: "IRDAI Annual Report", period: "FY 2024-25" },
  { value: "2,56,892", label: "cumulative MSME Samadhaan applications", source: "Ministry of MSME", period: "Cumulative, as of June 2026" },
  { value: "₹55,244.29 cr", label: "claimed payments in those Samadhaan applications", source: "Ministry of MSME", period: "Cumulative, as of June 2026" },
  { value: "₹8.1 lakh cr", label: "estimated locked in delayed MSME payments", source: "Economic Survey 2025-26", period: "Estimate, 2025-26" },
  { value: "1.31 lakh+", label: "disposals via e-Jagriti consumer commissions", source: "Government of India", period: "By mid-November 2025" },
  { value: "39,965", label: "e-commerce refund cases yielding about ₹32 crore", source: "NCH refund report", period: "April – December 2025" },
];
