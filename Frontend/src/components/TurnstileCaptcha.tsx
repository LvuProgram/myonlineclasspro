import { useRef, useEffect } from 'react';

interface TurnstileCaptchaProps {
  onTokenChange: (token: string) => void;
  error?: string;
}

export default function TurnstileCaptcha({ onTokenChange, error }: TurnstileCaptchaProps) {
  const turnstileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (turnstileRef.current && window.turnstile) {
      window.turnstile.render(turnstileRef.current, {
        sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '',
        callback: onTokenChange,
        'error-callback': () => onTokenChange(''),
      });
    }

    return () => {
      if (window.turnstile && turnstileRef.current) {
        try {
          window.turnstile.remove();
        } catch (e) {
          // ignore cleanup errors
        }
      }
    };
  }, [onTokenChange]);

  const resetCaptcha = () => {
    if (window.turnstile) {
      window.turnstile.reset();
      onTokenChange('');
    }
  };

  // Expose reset method to parent components if needed
  useEffect(() => {
    const captchaElement = turnstileRef.current;
    if (captchaElement) {
      (captchaElement as any).resetCaptcha = resetCaptcha;
    }
  }, []);

  return (
    <div>
      <div className="flex justify-center" ref={turnstileRef}></div>
      {error && <p className="text-sm text-red-600 text-center mt-2">{error}</p>}
    </div>
  );
}
