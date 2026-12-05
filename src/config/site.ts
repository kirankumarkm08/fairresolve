export type AppPath = "/" | "/how-it-works" | "/businesses" | "/respondents" | "/public-data";
import type { LucideIcon } from "lucide-react";
import { Building2, CircleCheckBig, Database, Route, Scale, ShieldCheck, Store, UserRound, Workflow } from "lucide-react";

export type NavLink = { label: string; to: AppPath; hash?: string; desc?: string; icon?: LucideIcon };
export type NavGroup = { label: string; intro: string; items: readonly NavLink[]; footer: NavLink };
export type NavEntry = NavLink | NavGroup;

// Single source of truth for brand details. Change the name here once.
export const site = {
  name: "FairResolve.org",
  tagline: "Settlement-first dispute resolution for India",
  company: {
    legalName: "QUANT CONCILIATION SOLUTIONS PRIVATE LIMITED",
    cin: "U74999KA2026PTC197775",
    address: "No 191, 3rd Floor, 2nd Main, HVR Layout, Magadi Main Road, Kamakshipalya, Bangalore North, Bangalore - 560079, Karnataka, India",
    email: "quantconciliation@gmail.com",
    phone: "+91 85533 15375",
  },  description:
    "A managed, voluntary and neutral process that helps two parties settle a dispute online — without giving legal advice or deciding who is right.",
  // Grouped navigation. `to` must be an existing route; `hash` scrolls to a section.
  nav: [
    { label: "Process", intro: "From first screening to a written, tracked settlement.", footer: { label: "Check your route", to: "/", hash: "check" }, items: [
      { label: "How it works", to: "/how-it-works", desc: "Screen, invite, negotiate, facilitate, perform", icon: Workflow },
      { label: "Screening outcomes", to: "/how-it-works", hash: "routes", desc: "The five places a case can go — including a public route", icon: Route },
      { label: "How cases close", to: "/how-it-works", hash: "closure", desc: "Why signed is not performed, and closed is not resolved", icon: CircleCheckBig },
    ] },
    { label: "Who it's for", intro: "One fair process, explained for each side.", footer: { label: "Send a pilot enquiry", to: "/", hash: "contact" }, items: [
      { label: "For businesses", to: "/businesses", desc: "What you submit and what the case manager does", icon: Building2 },
      { label: "If you were invited", to: "/respondents", desc: "Who started it, who pays, and how to decline", icon: UserRound },
      { label: "Individuals & small firms", to: "/", hash: "who", desc: "When ordinary support has not fixed it", icon: Store },
    ] },
    { label: "Trust", intro: "How we stay neutral and what we will never promise.", footer: { label: "Read the FAQ", to: "/", hash: "faq" }, items: [
      { label: "Fairness principles", to: "/", hash: "trust", desc: "Voluntary, neutral, and your legal rights stay", icon: Scale },
      { label: "Public data & routes", to: "/public-data", desc: "Official figures and free government routes", icon: Database },
    ] },
    { label: "FAQ", to: "/", hash: "faq" },
  ],
  legal: [],
  // Language-ready: add entries when translations exist.
  languages: [{ code: "en", label: "English" }],
} as const satisfies { nav: readonly NavEntry[] } & Record<string, unknown>;




