// Shared contact-form rules: the API route validates with these, the form renders the options.
// No imports on purpose, so `node --test` can run the test file directly.

export const eventTypes = ["Wedding", "Portrait", "Brand film", "Other"] as const;

export const budgetRanges = [
  "Under LKR 150,000",
  "LKR 150,000 – 300,000",
  "LKR 300,000 – 600,000",
  "Over LKR 600,000",
  "Not sure yet",
] as const;

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  eventType: (typeof eventTypes)[number];
  date: string;
  location: string;
  budget: (typeof budgetRanges)[number];
  message: string;
};

export type ValidationResult =
  | { ok: true; data: Enquiry }
  | { ok: false; errors: Partial<Record<keyof Enquiry, string>> };

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateEnquiry(input: unknown): ValidationResult {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data = {
    name: str(raw.name),
    email: str(raw.email),
    phone: str(raw.phone),
    eventType: str(raw.eventType),
    date: str(raw.date),
    location: str(raw.location),
    budget: str(raw.budget),
    message: str(raw.message),
  };
  const errors: Partial<Record<keyof Enquiry, string>> = {};

  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 200)
    errors.email = "Please enter a valid email address.";
  if (data.phone && !/^\+?[\d\s()-]{7,20}$/.test(data.phone))
    errors.phone = "Please enter a valid phone number, or leave it blank.";
  if (!eventTypes.includes(data.eventType as Enquiry["eventType"]))
    errors.eventType = "Please choose what you are planning.";
  if (data.date && (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || Number.isNaN(Date.parse(data.date))))
    errors.date = "Please choose a valid date, or leave it blank.";
  // 36h of slack: "today" in the visitor's timezone can be yesterday in UTC, where the server runs.
  else if (data.date && Date.parse(data.date) < Date.now() - 36 * 60 * 60 * 1000)
    errors.date = "Please choose today or a future date.";
  if (data.location.length > 120) errors.location = "Please keep the location under 120 characters.";
  if (!budgetRanges.includes(data.budget as Enquiry["budget"]))
    errors.budget = "Please choose a budget range.";
  if (data.message.length < 10 || data.message.length > 2000)
    errors.message = "Please write a short message (10 to 2000 characters).";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data: data as Enquiry };
}
