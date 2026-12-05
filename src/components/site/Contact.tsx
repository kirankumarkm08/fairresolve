import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2 } from "lucide-react";
import { enquirySchema, MESSAGE_MAX, type Enquiry } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SectionHeading } from "./Reveal";
import { MediaSlot } from "./MediaSlot";
import { media } from "@/content/media";
import { cn } from "@/lib/utils";

const roles = [
  { v: "enterprise", l: "A business", d: "You want to offer this to customers or merchants." },
  { v: "individual", l: "An individual or small business", d: "You have a dispute you want to settle." },
  { v: "respondent", l: "Invited to a case", d: "Someone else started a case with you." },
] as const;

const defaults = { name: "", email: "", organisation: "", message: "", role: "enterprise" } as const;

export function Contact() {
  const form = useForm<Enquiry>({ resolver: zodResolver(enquirySchema), mode: "onTouched", defaultValues: defaults });
  const send = useServerFn(submitEnquiry);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const m = useMutation({
    mutationFn: (data: Enquiry) => send({ data }),
    onSuccess: (res, vars) => {
      if (res.ok) {
        setSentTo(vars.email);
        form.reset(defaults);
      }
    },
  });
  const failed = m.isError || (m.data && !m.data.ok);
  const messageLength = form.watch("message")?.length ?? 0;

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <SectionHeading eyebrow="Pilot enquiry" title="Talk to us about a pilot." intro="It takes about two minutes. Please don't share confidential case documents here." />
          <MediaSlot type="image" aspectRatio="3 / 2" sizes="(min-width: 768px) 40vw, 100vw" className="mt-8 hidden md:block" {...media.handshake} />
        </div>

        <div className="min-w-0 lg:col-span-7" aria-live="polite">
          {sentTo ? (
            <div className="flex flex-col items-start rounded-3xl border bg-card p-8 shadow-soft sm:p-10">
              <CheckCircle2 className="size-12 text-ring" aria-hidden />
              <h3 className="mt-5 text-2xl font-semibold">Thank you — your enquiry has been received.</h3>
              <p className="mt-3 max-w-prose text-muted-foreground">
                We'll reply to <span className="break-words font-medium text-foreground">{sentTo}</span>. [PLACEHOLDER: typical reply time.] Sending an enquiry doesn't start a case or commit you to anything.
              </p>
              <Button variant="outline" className="mt-8 rounded-full" onClick={() => { setSentTo(null); m.reset(); }}>
                Send another enquiry
              </Button>
            </div>
          ) : (
            <Form {...form}>
              <form noValidate onSubmit={form.handleSubmit((d) => m.mutate(d))} className="grid min-w-0 gap-6 rounded-3xl border bg-card p-4 shadow-elevated sm:grid-cols-2 sm:p-8">
                <p className="text-sm text-muted-foreground sm:col-span-2">All fields are required unless marked optional.</p>

                <FormField control={form.control} name="role" render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel className="text-base">Which best describes you?</FormLabel>
                    <FormControl>
                      <RadioGroup value={field.value} onValueChange={field.onChange} className="grid gap-2">
                        {roles.map((r) => (
                          <FormItem key={r.v} className="space-y-0">
                            <FormLabel className={cn("flex h-full cursor-pointer flex-col items-start gap-1 rounded-2xl border p-4 font-normal transition-colors hover:bg-secondary", field.value === r.v && "border-ring bg-secondary")}>
                              <span className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-2 font-medium">
                                <FormControl><RadioGroupItem value={r.v} /></FormControl>{r.l}
                              </span>
                              <span className="text-xs text-muted-foreground">{r.d}</span>
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Full name</FormLabel><FormControl><Input autoComplete="name" placeholder="e.g. Asha Rao" className="h-11" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email address</FormLabel><FormControl><Input type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className="h-11" {...field} /></FormControl><FormDescription>We only use this to reply.</FormDescription><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="organisation" render={({ field }) => (
                  <FormItem className="sm:col-span-2"><FormLabel>Organisation <span className="font-normal text-muted-foreground">(optional)</span></FormLabel><FormControl><Input autoComplete="organization" className="h-11" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>How can we help?</FormLabel>
                    <FormDescription>For example: the type of dispute, rough monthly volume, or what you've already tried.</FormDescription>
                    <FormControl><Textarea rows={5} maxLength={MESSAGE_MAX} {...field} /></FormControl>
                    <div className="flex justify-between gap-4">
                      <FormMessage />
                      <span className={cn("ml-auto shrink-0 text-xs tabular-nums", messageLength > MESSAGE_MAX - 50 ? "text-destructive" : "text-muted-foreground")}>{messageLength}/{MESSAGE_MAX}</span>
                    </div>
                  </FormItem>
                )} />
                <FormField control={form.control} name="consent" render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <div className="flex items-start gap-3 rounded-2xl bg-secondary p-4">
                      <FormControl><Checkbox className="mt-0.5" checked={field.value === true} onCheckedChange={(c) => field.onChange(c === true)} /></FormControl>
                      <FormLabel className="font-normal leading-snug">I understand this is not legal advice, and that the other party's participation is voluntary.</FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />

                {failed && (
                  <p role="alert" className="rounded-2xl border border-destructive/40 p-4 text-sm text-destructive sm:col-span-2">
                    We couldn't send your enquiry just now. Your answers are still here — please try again in a moment.
                  </p>
                )}

                <Button type="submit" size="lg" disabled={m.isPending} className="h-12 rounded-full active:scale-[0.97] sm:col-span-2 sm:justify-self-start sm:px-10">
                  {m.isPending ? (<><Loader2 className="animate-spin" aria-hidden />Sending…</>) : "Send enquiry"}
                </Button>
              </form>
            </Form>
          )}
        </div>
      </div>
    </section>
  );
}
