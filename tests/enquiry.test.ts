import { describe, expect, it } from "vitest";
import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

const valid: EnquiryInput = {
  name: "A. Person",
  email: "a.person@example.com",
  organization: "Example Ltd",
  role: "",
  country: "India",
  interests: ["Audits & assessments"],
  timeline: "",
  message: "We need to prepare for an ISO/IEC 27001 certification audit.",
  consent: true,
  website: "",
};

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it("requires the mandatory fields", () => {
    const e = validateEnquiry({ ...valid, name: " ", email: "", organization: "", country: "", interests: [], message: "", consent: false });
    expect(Object.keys(e).sort()).toEqual(["consent", "country", "email", "interests", "message", "name", "organization"]);
  });

  it("rejects malformed emails and short messages", () => {
    expect(validateEnquiry({ ...valid, email: "not-an-email" }).email).toBeDefined();
    expect(validateEnquiry({ ...valid, message: "too short" }).message).toBeDefined();
  });

  it("rejects values outside the allowed lists", () => {
    expect(validateEnquiry({ ...valid, country: "Mars" }).country).toBeDefined();
    expect(validateEnquiry({ ...valid, interests: ["Hacking"] }).interests).toBeDefined();
    expect(validateEnquiry({ ...valid, timeline: "Yesterday" }).timeline).toBeDefined();
  });

  it("flags the honeypot", () => {
    expect(validateEnquiry({ ...valid, website: "spam.example" }).website).toBeDefined();
  });
});
