import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("contact form delivery", () => {
  it("posts to FormSubmit AJAX for me@kavehrs.com", () => {
    const src = readFileSync(
      resolve("src/components/ContactForm.astro"),
      "utf8",
    );
    expect(src).toContain("https://formsubmit.co/ajax/me@kavehrs.com");
    expect(src).toContain('name="_honey"');
    expect(src).toContain("data-sending");
    expect(src).toContain("data-form-error");
    expect(src).toContain("data-retry");
    expect(src).not.toMatch(/وصل نیست|not connected|اعتبارسنجی سمت/i);
  });

  it("documents the public FormSubmit endpoint", () => {
    const docs = readFileSync(resolve("docs/contact-form.md"), "utf8");
    expect(docs).toContain("https://formsubmit.co/ajax/me@kavehrs.com");
    expect(docs).toContain("activation");
  });
});
