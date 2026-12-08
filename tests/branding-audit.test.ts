import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { brandConfig } from "@/config/brand";

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe("Pre-Launch Branding & Compliance Audit", () => {
  it("uses configurable pre-launch identity and legal placeholders", () => {
    expect(brandConfig.name.length).toBeGreaterThan(2);
    expect(brandConfig.legalEntityPlaceholder).toContain("Configure Prior to Public Deployment");
    expect(brandConfig.preLaunchDisclaimer).toContain("concept validation");
    expect(brandConfig.preLaunchDisclaimer).toContain("constitutes legal advice");
  });

  it("contains no hardcoded third-party company/agency names or fake stats in public pages", () => {
    const srcRoot = path.resolve(__dirname, "../src");
    const files = collectSourceFiles(srcRoot);
    const forbiddenPatterns = [
      /10,000\+?\s*customers/i,
      /500\+?\s*companies\s*trust/i,
      /launching\s+(?:in\s+)?(?:q[1-4]\s*202\d|january|february|march|april|may|june|july|august|september|october|november|december)\s+202\d/i,
      /founded\s+by\s+[A-Z]/i,
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      for (const rx of forbiddenPatterns) {
        expect(content, `Forbidden pattern ${rx} matched in ${file}`).not.toMatch(rx);
      }
    }
  });
});
