// Run with `npm test` (Node 24 runs TypeScript tests directly).
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry } from "./contact.ts";

const daysFromNow = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

const valid = {
  name: "Amaya Silva",
  email: "amaya@example.com",
  phone: "+94 77 123 4567",
  eventType: "Wedding",
  date: daysFromNow(60),
  location: "Galle",
  budget: "Not sure yet",
  message: "We are planning a small wedding in Galle next February.",
};

test("accepts a complete enquiry and trims whitespace", () => {
  const result = validateEnquiry({ ...valid, name: "  Amaya Silva  " });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.name, "Amaya Silva");
});

test("optional fields may be blank", () => {
  assert.equal(validateEnquiry({ ...valid, phone: "", date: "", location: "" }).ok, true);
});

test("rejects bad email, unknown options, short message and junk input", () => {
  const result = validateEnquiry({ ...valid, email: "nope", eventType: "Party", budget: "1", message: "hi" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.deepEqual(Object.keys(result.errors).sort(), ["budget", "email", "eventType", "message"]);
  assert.equal(validateEnquiry(null).ok, false);
  assert.equal(validateEnquiry({ ...valid, date: "2027-13-45" }).ok, false);
});

test("rejects past dates but accepts today", () => {
  const past = validateEnquiry({ ...valid, date: daysFromNow(-3) });
  assert.equal(past.ok, false);
  if (!past.ok) assert.equal(past.errors.date, "Please choose today or a future date.");
  assert.equal(validateEnquiry({ ...valid, date: daysFromNow(0) }).ok, true);
});
