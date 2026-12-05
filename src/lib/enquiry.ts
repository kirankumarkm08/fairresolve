import { z } from "zod";

export const MESSAGE_MAX = 1000;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (at least 2 letters).").max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().min(1, "We need an email address to reply to you.").email("That email doesn't look right — check for a missing @ or dot.").max(255),
  organisation: z.string().trim().max(150, "Please keep this under 150 characters."),
  role: z.enum(["enterprise", "individual", "respondent"], { message: "Choose the option that best describes you." }),
  message: z.string().trim().min(10, "A little more detail helps — at least 10 characters.").max(MESSAGE_MAX, `Please keep your message under ${MESSAGE_MAX} characters.`),
  consent: z.literal(true, { message: "Please tick this box so we know you've read it." }),
});
export type Enquiry = z.infer<typeof enquirySchema>;
