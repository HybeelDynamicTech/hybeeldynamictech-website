import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";
const sample = {
  name: "Demo",
  email: "demo@example.com",
  phone: "+15551234567",
  country: "Nigeria",
  brand: "Demo",
  industry: "Technology",
  link: "",
  stage: "Idea",
  services: ["ai"],
  goals: "Sample brief",
  budget: "Still deciding",
  readiness: "Ready to hire",
  timeline: "Immediately",
};
for (const mode of ["resend", "webhook", "offline"]) {
  const port = 3300 + ["resend", "webhook", "offline"].indexOf(mode);
  const url = "http://127.0.0.1:" + port;
  const proc = spawn(
    process.execPath,
    [
      "--require",
      "./tests/mock-provider.cjs",
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      String(port),
    ],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        RESEND_API_KEY: mode === "resend" ? "mock" : "",
        INQUIRY_FROM: "test@example.invalid",
        INQUIRY_WEBHOOK_URL:
          mode === "webhook" ? "https://example.invalid/hook" : "",
      },
    },
  );
  try {
    for (let i = 0; i < 50; i++) {
      try {
        await fetch(url);
        break;
      } catch {
        await delay(100);
      }
    }
    const post = async (obj, origin = url) =>
      (
        await fetch(url + "/api/inquiry", {
          method: "POST",
          headers: { "content-type": "application/json", origin },
          body: JSON.stringify(obj),
        })
      ).status;
    assert.equal(await post({ ...sample, email: "bad" }), 422);
    assert.equal(await post({ ...sample, companyFax: "spam" }), 422);
    assert.equal(await post(sample, "https://example.invalid"), 403);
    assert.equal(await post(sample), mode === "offline" ? 503 : 200);
    console.log(mode, "passed");
  } finally {
    proc.kill();
  }
}
