import { describe, expect, it } from "vitest";
import { suggestRoute } from "@/lib/route-check";

const base = { urgent: false, activeCase: false, triedSupport: true, stillTalking: true };

describe("suggestRoute", () => {
  it("sends urgent, criminal or safety matters to a lawyer or court", () => {
    expect(suggestRoute({ ...base, urgent: true, activeCase: true })).toBe("lawyer");
  });
  it("excludes matters already before a court or ombudsman", () => {
    expect(suggestRoute({ ...base, activeCase: true })).toBe("excluded");
  });
  it("points to a public route first when ordinary support was not tried", () => {
    expect(suggestRoute({ ...base, triedSupport: false })).toBe("public");
  });
  it("suggests a neutral when the parties are not talking", () => {
    expect(suggestRoute({ ...base, stillTalking: false })).toBe("assisted");
  });
  it("suggests direct negotiation otherwise", () => {
    expect(suggestRoute(base)).toBe("direct");
  });
});
