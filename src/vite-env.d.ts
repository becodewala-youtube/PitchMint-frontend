/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_SENTRY_DSN?: string;
  readonly VITE_GOOGLE_CLIENT_ID?: string;
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAIL_PUBLIC_KEY?: string;
  readonly VITE_EMAILJS_EMAILID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
