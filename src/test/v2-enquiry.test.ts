import { describe, expect, it } from "vitest";
import { enquiryEmail } from "@/components/v2/v2-contact";

describe("V2 email enquiries", () => {
  it("addresses the enquiry to Divya and includes the visitor's details", () => {
    const data = new FormData();
    data.set("name", "Test Parent");
    data.set("email", "parent@example.com");
    data.set("message", "I would like a discovery call.");
    const href = enquiryEmail(data);
    expect(href.startsWith("mailto:divya@consciousnest.co?")).toBe(true);
    const query = new URLSearchParams(href.split("?").at(1));
    expect(query.get("subject")).toBe("Conscious Nest enquiry");
    expect(query.get("body")).toContain("Name: Test Parent\nEmail: parent@example.com");
    expect(query.get("body")).toContain("I would like a discovery call.");
  });
});