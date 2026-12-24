import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  interest: "Pottery classes",
  message: "I would like to join a weekend class.",
};

describe("contact form rules", () => {
  it("accepts a complete enquiry without a phone number", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an enquiry with an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "asha-at-example" }).success).toBe(false);
  });

  it("rejects a message that is too short to act on", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });
});
