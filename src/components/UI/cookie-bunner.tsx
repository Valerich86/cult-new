"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const CONSENT_KEY = "cult-consent";

type Consent = "accepted" | "declined" | null;

function readConsent(): Consent {
  const v = localStorage.getItem(CONSENT_KEY);
  return v === "true" ? "accepted" : v === "false" ? "declined" : null;
}

export default function CookieBanner() {
  const pathname = usePathname();
  const [decision, setDecision] = useState<Consent>(null);
  const [ready, setReady] = useState(false);
  const isHiddenPath =
    pathname === "/privacy" ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/auth");

  useEffect(() => {
    setDecision(readConsent());
    setReady(true);

    // Возможность открыть баннер заново (например, из футера)
    const open = () => setDecision(null);
    window.addEventListener("open-consent", open);
    return () => window.removeEventListener("open-consent", open);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "true");
    setDecision("accepted");
    window.dispatchEvent(new Event("consent-changed")); // Метрика смонтируется без перезагрузки
  };

  const handleRevoke = () => {
    const wasAccepted = readConsent() === "accepted";
    localStorage.setItem(CONSENT_KEY, "false");
    setDecision("declined");
    window.dispatchEvent(new Event("consent-changed"));
    if (wasAccepted) {
      // Метрика уже была загружена — «выгрузить» её нельзя, чистый вариант: перезагрузка
      window.location.reload();
    }
    // Если согласия раньше не было — перезагрузка не нужна, баннер просто исчезает
  };

  if (!ready || isHiddenPath || decision !== null) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 w-full bg-white shadow x-spacing py-2 animate-banner">
      <div className="flex flex-wrap justify-center xl:justify-between items-center gap-y-2 w-full">
        <div className="text-sm text-brown/70 text-center w-full">
          <p>
            Мы используем cookies Яндекс.Метрики для анализа посещаемости сайта.
            Подробнее в{" "}
            <Link href="/privacy" target="_blank" className="underline">
              Политике конфиденциальности
            </Link>
          </p>
        </div>

        <div className="flex gap-2 w-full justify-center">
          <button
            onClick={handleAccept}
            className="text-peachy1 py-1"
            style={{ width: "100px" }}
          >
            Принять
          </button>
          <button
            onClick={handleRevoke}
            className="text-secondary py-1 px-5"
            style={{ backgroundColor: "#8c5e4d", width: "100px" }}
          >
            Отклонить
          </button>
        </div>
      </div>
    </div>
  );
}



