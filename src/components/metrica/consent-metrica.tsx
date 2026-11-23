"use client";

import { useEffect, useState, ReactNode } from "react";
import { YandexMetricaProvider, standardYMInitParameters } from "@artginzburg/next-ym";

const CONSENT_KEY = "cult-consent";
const COUNTER_ID = Number(process.env.NEXT_PUBLIC_YANDEX_METRICA_ID);
const hasId = Number.isFinite(COUNTER_ID) && COUNTER_ID > 0;

export default function ConsentMetrica({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<boolean | null>(null);

  useEffect(() => {
    setConsent(localStorage.getItem(CONSENT_KEY) === "true");
    const onConsentChange = () =>
      setConsent(localStorage.getItem(CONSENT_KEY) === "true");
    window.addEventListener("consent-changed", onConsentChange);
    return () => window.removeEventListener("consent-changed", onConsentChange);
  }, []);

  return (
    <YandexMetricaProvider
      tagID={consent === true && hasId ? COUNTER_ID : undefined}
      initParameters={standardYMInitParameters}
    >
      {children}
    </YandexMetricaProvider>
  );
}
