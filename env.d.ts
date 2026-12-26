declare module '*.scss';

declare module '*.flac' {
  const url: string;
  export default url;
}

interface ImportMetaEnv {
  /** package.json version value. */
  readonly APP_VERSION: string;
  /** Last build date */
  readonly BUILD_DATE: string;
  /** Static Site Generation to Markdown */
  readonly SSG_MD: boolean;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<Record<string, never>, Record<string, never>, any>;
  export default component;
}

/** Icon descriptors of `@carbon/icons`, which ships without type declarations. */
declare module '@carbon/icons/es/*.js' {
  const icon: Record<string, unknown>;
  export default icon;
}
