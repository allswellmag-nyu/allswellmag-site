import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: "a7fjaogb", dataset: "production" },
  // Hosted at https://allswell.sanity.studio after `npm run deploy`.
  studioHost: "allswell",
  deployment: { appId: "oubnx66jigpmjd820nhwppox", autoUpdates: true },
  // The CLI evaluates the config through Vite, which runs lexorank (a CommonJS dependency of
  // the drag-to-reorder plugin) as ESM and crashes schema extraction on deploy. Let Node load it.
  vite: { ssr: { external: ["lexorank"] } },
});
