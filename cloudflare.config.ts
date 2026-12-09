import { readFileSync } from "node:fs";
import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig(() => {
  const release = JSON.parse(readFileSync(new URL("./apps/worker/dist/release.json", import.meta.url), "utf8"));
  return {
    accountId: "c07a7e704db1808e1fff91bed2b1cd49",
    worker: {
      name: "hospital-fabric-cloud",
      compatibilityDate: "2026-11-17",
      entrypoint: "apps/worker/dist/index.mjs",
      workersDev: false,
      previewUrls: false,
      observability: { enabled: true },
      domains: ["hospital.gmac.io", "med.gmac.io"],
      triggers: [triggers.scheduled({ schedule: "* * * * *" })],
      env: {
        HF_PROFILE: bindings.text("cloud"),
        ALLOW_DEV_BOOTSTRAP: bindings.text("0"),
        LEGACY_HOSTS: bindings.text("med.gmac.io"),
        CANONICAL_ORIGIN: bindings.text("https://hospital.gmac.io"),
        FG_APP: bindings.text("hospital-fabric"),
        FG_STAGE: bindings.text("production"),
        HF_COMMIT: bindings.text(release.sourceSha),
        FG_COMMIT_HASH: bindings.text(release.sourceSha),
        FG_BUNDLE_SHA256: bindings.text(release.bundleSha256),
        DB: bindings.d1({ name: "hospital-fabric-cloud-core", id: "64d630cc-4385-4519-88ca-d4ed488eeeda" }),
        LIS_DB: bindings.d1({ name: "hospital-fabric-cloud-lis", id: "89fd3be4-d85a-4e48-a676-faf269100677" }),
        DEMO_RATE_LIMITER: bindings.rateLimit({ namespace: "1002", simple: { limit: 60, period: 60 } }),
      },
    },
  };
});
