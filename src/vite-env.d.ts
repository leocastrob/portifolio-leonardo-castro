/// <reference types="vite/client" />

declare module '*.pdf' {
    const value: string
    export default value
  }

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}