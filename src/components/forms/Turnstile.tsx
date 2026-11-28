"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/**
 * Cloudflare Turnstile widget. When NEXT_PUBLIC_TURNSTILE_SITE_KEY is not set
 * the widget renders nothing and the server skips verification, which keeps
 * local development friction free.
 */
export function Turnstile({
  onToken,
  theme = "light",
}: {
  onToken: (token: string | null) => void;
  theme?: "light" | "dark";
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!siteKey) return;

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-pg-turnstile="true"]',
    );

    if (existing) {
      const markReady = () => setReady(true);
      if (window.turnstile) {
        const timer = window.setTimeout(markReady, 0);
        return () => window.clearTimeout(timer);
      }
      existing.addEventListener("load", markReady, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.dataset.pgTurnstile = "true";
    script.addEventListener("load", () => setReady(true), { once: true });
    document.head.appendChild(script);
  }, [siteKey]);

  const handleToken = useCallback(
    (token: string | null) => {
      onToken(token);
    },
    [onToken],
  );

  useEffect(() => {
    if (!ready || !siteKey || !containerRef.current || widgetId.current) return;

    const rendered = window.turnstile?.render(containerRef.current, {
      sitekey: siteKey,
      theme,
      callback: (token: string) => handleToken(token),
      "expired-callback": () => handleToken(null),
      "error-callback": () => handleToken(null),
    });
    widgetId.current = rendered ?? null;

    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [ready, siteKey, theme, handleToken]);

  if (!siteKey) {
    return (
      <p className="text-[0.75rem] text-graphite-400">
        Spam protection is inactive — set NEXT_PUBLIC_TURNSTILE_SITE_KEY to enable
        Cloudflare Turnstile.
      </p>
    );
  }

  return <div ref={containerRef} className="min-h-[65px]" />;
}
