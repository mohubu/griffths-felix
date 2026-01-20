/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly BASE_URL: string
  // Add other env variables here as needed
  // readonly VITE_SANITY_PROJECT_ID: string
  // readonly VITE_SANITY_DATASET: string
  // readonly VITE_WEB3FORMS_ACCESS_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
