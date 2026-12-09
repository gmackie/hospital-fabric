import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({ noBundle: true, baseDir: "apps/worker/dist" });
