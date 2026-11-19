/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SANITY_PROJECT_ID: string;
  readonly VITE_SANITY_DATASET?: string;
  // Optional: a Behold.so feed ID to use when the Studio's Instagram feed ID is empty.
  readonly VITE_BEHOLD_FEED_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
