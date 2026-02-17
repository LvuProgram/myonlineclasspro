/// <reference types="vite/client" />

interface Window {
  turnstile?: {
    render: (element: HTMLElement, options: TurnstileOptions) => void;
    reset: () => void;
    remove: () => void;
  };
}

interface TurnstileOptions {
  sitekey: string;
  callback?: (token: string) => void;
  'error-callback'?: () => void;
  [key: string]: any;
}
