import type { screeningRoutes } from "@/content/blueprint";

export type RouteId = (typeof screeningRoutes)[number]["id"];
export type RouteAnswers = { urgent: boolean; activeCase: boolean; triedSupport: boolean; stillTalking: boolean };

// Illustrative self-check only; a case manager makes the real screening decision.
export function suggestRoute(a: RouteAnswers): RouteId {
  if (a.urgent) return "lawyer";
  if (a.activeCase) return "excluded";
  if (!a.triedSupport) return "public";
  return a.stillTalking ? "direct" : "assisted";
}
