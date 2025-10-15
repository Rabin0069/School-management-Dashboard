/// <reference types="vite/client" /> // optional, only if using Vite

interface ImportMeta {
  readonly env: {
    readonly NODE_ENV: 'development' | 'production' | 'test';
    readonly [key: string]: string | undefined;
  };
}
