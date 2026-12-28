/** Published NexCraft Academy commercial terms. INR only. */

export const ACADEMY_CONTACT_EMAIL = "hello@nexcrafttech.com";
export const ACADEMY_CONTACT_PHONE = "+91 87785 85263";
export const ACADEMY_CONTACT_PHONE_TEL = "+918778585263";
export const ACADEMY_CONTACT_ADDRESS = "17/6 Bharathiyar Street, MGR Nagar, Chennai 600078";

export const OFFER_VALID_THROUGH_LABEL = "Offer valid through 30 June 2027";
export const OFFER_LOCK_NOTICE = "Offer valid through 30 June 2027";

export const COHORT_FORMAT = {
  duration: "Up to 3–4 months",
  batches: "Weekday and weekend batches",
  batchSize: "Maximum 10 learners per batch",
  installments: "Installments are available. Contact us for installment terms.",
} as const;

export const REFUND_POLICY =
  "Refund before your batch starts: 100%. Refund within the first week after your batch starts: 50%. No refund after the first week. You may move to a later batch at no extra fee.";

export const CERTIFICATE_VERIFY =
  "Employers can email hello@nexcrafttech.com with the learner's name and course to confirm completion. We verify against our own enrolment records.";

export const FYP_CONTACT_NOTE =
  "Final-year project mentorship is arranged by direct contact only. You own the college submission. We do not submit it.";

export const TECH_TRACK_SLUGS = [
  "data-science-and-artificial-intelligence",
  "generative-ai-and-agentic-ai-development",
  "mlops-and-llm-engineering",
  "data-engineering-and-modern-lakehouse",
  "cyber-security-and-ethical-hacking",
  "cloud-computing-and-devops",
  "full-stack-web-development",
  "java-and-javascript-full-stack-development",
] as const;

export const MGMT_FINANCE_TRACK_SLUGS = [
  "business-analytics-and-ai",
  "product-management-and-ai-strategy",
  "financial-modeling-valuation-and-analytics",
] as const;

export type CoursePricing = {
  slug: string;
  group: "tech" | "mgmt";
  standardInr: number;
  offerInr: number;
  studentIdInr: number | null;
};

export function formatInr(amount: number): string {
  return `INR ${amount.toLocaleString("en-IN")} + GST`;
}

export function getCoursePricing(slug: string): CoursePricing | null {
  if ((TECH_TRACK_SLUGS as readonly string[]).includes(slug)) {
    return {
      slug,
      group: "tech",
      standardInr: 15000,
      offerInr: 7000,
      studentIdInr: 5000,
    };
  }
  if ((MGMT_FINANCE_TRACK_SLUGS as readonly string[]).includes(slug)) {
    return {
      slug,
      group: "mgmt",
      standardInr: 20000,
      offerInr: 8000,
      studentIdInr: null,
    };
  }
  return null;
}
