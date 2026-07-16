"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import type { BaseSyntheticEvent } from "react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { serviceOptions, serviceQueryMap } from "@/lib/data";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().min(6, "Please enter your phone number."),
  company: z.string().optional(),
  website: z.string().optional(),
  service: z.string().min(1, "Please select a service."),
  message: z.string().min(12, "Please share a little more detail.")
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: "" }
  });

  useEffect(() => {
    const queryService = searchParams.get("service");
    if (queryService && serviceQueryMap[queryService]) {
      setValue("service", serviceQueryMap[queryService], { shouldValidate: true });
    }
  }, [searchParams, setValue]);

  async function onSubmit(values: ContactValues, event?: BaseSyntheticEvent) {
    void values;
    setStatus("idle");
    const form = event?.target as HTMLFormElement | undefined;
    form?.submit();
  }

  return (
    <form
      action="https://formsubmit.co/suman.kc0888@gmail.com"
      method="POST"
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4"
    >
      <input type="hidden" name="_subject" value="New sumeXa website inquiry" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      {[
        ["fullName", "Full Name"],
        ["email", "Email"],
        ["phone", "Phone"],
        ["company", "Company"],
        ["website", "Website"]
      ].map(([name, label]) => (
        <label key={name} className="grid gap-2 text-sm font-semibold text-ink/70">
          {label}
          <input {...register(name as keyof ContactValues)} className="focus-ring rounded-3xl border border-primary/15 bg-white px-4 py-3 text-ink" />
          {errors[name as keyof ContactValues] && <span className="text-xs text-primary">{errors[name as keyof ContactValues]?.message}</span>}
        </label>
      ))}
      <label className="grid gap-2 text-sm font-semibold text-ink/70">
        Service
        <select {...register("service")} className="focus-ring rounded-3xl border border-primary/15 bg-white px-4 py-3 text-ink">
          <option value="">Select Service</option>
          {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
        {errors.service && <span className="text-xs text-primary">{errors.service.message}</span>}
      </label>
      <label className="grid gap-2 text-sm font-semibold text-ink/70">
        Message
        <textarea {...register("message")} rows={5} className="focus-ring resize-none rounded-3xl border border-primary/15 bg-white px-4 py-3 text-ink" />
        {errors.message && <span className="text-xs text-primary">{errors.message.message}</span>}
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-pinkSoft px-6 py-3 font-bold text-ink shadow-glow transition hover:shadow-blueGlow disabled:opacity-65"
      >
        {isSubmitting ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
      </button>
      {status === "success" && <p className="rounded-3xl bg-blueSoft px-4 py-3 text-sm font-bold text-ink">Thank you. Your message has been received.</p>}
      {status === "error" && <p className="rounded-3xl bg-pinkSoft px-4 py-3 text-sm font-bold text-ink">Something went wrong. Please email directly at suman.kc0888@gmail.com.</p>}
    </form>
  );
}
