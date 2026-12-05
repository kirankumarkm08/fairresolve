import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry";

// Public on purpose (anyone can enquire): validates, then inserts one row under an insert-only policy.
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("pilot_enquiries").insert({
      name: data.name,
      email: data.email,
      organisation: data.organisation,
      role: data.role,
      message: data.message,
    });
    if (error) {
      console.error("pilot_enquiries insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
