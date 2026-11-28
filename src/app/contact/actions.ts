"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { isRateLimited } from "@/lib/rate-limit";
import type { InquiryState } from "./state";

export async function submitInquiry(
  _prevState: InquiryState | null,
  formData: FormData
): Promise<InquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const serviceOfInterest = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent") === "on";
  const honeypot = String(formData.get("website") ?? "").trim();

  const errors: Record<string, string> = {};

  if (honeypot) {
    return { status: "error", errors: { _form: "Invalid submission." }, message: "Invalid submission." };
  }
  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter a valid full name (2–100 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    errors.email = "Please enter a valid work email address.";
  }
  if (phone.length > 40) {
    errors.phone = "Phone number is too long.";
  }
  if (company.length > 120) {
    errors.company = "Company name is too long.";
  }
  if (!serviceOfInterest) {
    errors.service = "Please select a solution of interest.";
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = "Please describe your project (10–5,000 characters).";
  }
  if (!consent) {
    errors.consent = "Please consent to Vision Tech Shilpi using your details to respond.";
  }
  if (Object.keys(errors).length) {
    return { status: "error", errors, message: "Please fix the errors below and try again." };
  }

  const forwarded = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
  const key = forwarded || "unknown";
  if (isRateLimited(`contact:${key}`, 5, 60 * 60 * 1000)) {
    return {
      status: "error",
      errors: { _form: "Please wait a little before sending another enquiry." },
      message: "Please wait a little before sending another enquiry.",
    };
  }

  try {
    await db.contactInquiry.create({
      data: {
        name,
        email,
        phone: phone || null,
        company: company || null,
        serviceOfInterest: serviceOfInterest || null,
        message,
        consent,
      },
    });
  } catch {
    return {
      status: "error",
      errors: { _form: "We couldn’t save your enquiry. Please try again later or contact us directly." },
      message: "We couldn’t save your enquiry. Please try again later or contact us directly.",
    };
  }

  redirect("/contact?sent=1");
}
