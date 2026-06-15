// src/pages/_app.tsx
import "../styles/globals.css";
import { Toaster } from "react-hot-toast";
import type { AppProps } from "next/app";
import GlobalSEO from "@/components/seo/GlobalSEO";
import Script from "next/script";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import StartupLoader from "@/components/StartupLoader";
import { AnimatePresence } from "framer-motion";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  /* ======================
     STARTUP LOADER TIMER
  ====================== */
useEffect(() => {
  const handleLoad = () => setLoading(false);

  if (document.readyState === "complete") {
    handleLoad();
  } else {
    window.addEventListener("load", handleLoad);
  }

  return () => window.removeEventListener("load", handleLoad);
}, []);

  /* ======================
     CTA CLICK TRACKING
  ====================== */
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const action = target.closest("[data-gtag]") as HTMLElement;

      if (action && window.gtag) {
        window.gtag("event", action.dataset.gtag!, {
          event_category: "CTA",
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  /* ======================
     ROUTE CHANGE TRACKING
  ====================== */
  useEffect(() => {
    if (!GA_ID) return;

    const handleRouteChange = (url: string) => {
      if (typeof window.gtag === "function") {
        window.gtag("config", GA_ID, {
          page_path: url,
        });
      }
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  /* ======================
     RENDER
  ====================== */
  return (
    <>
      {/* 🔥 STARTUP LOADER */}
     <AnimatePresence>
        {loading && <StartupLoader isLoading={loading} />}
      </AnimatePresence>

      {/* 🔥 MAIN APP (hide while loading) */}
      {!loading && (
        <>
          {/* Google Analytics */}
          {GA_ID && (
            <>
              <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              />
              <Script id="ga-init" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  window.gtag = gtag;
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `}
              </Script>
            </>
          )}

          {/* Razorpay */}
          <Script
            src="https://checkout.razorpay.com/v1/checkout.js"
            strategy="afterInteractive"
          />

          <GlobalSEO />
          <Component {...pageProps} />
          <Toaster position="top-right" reverseOrder={false} />
        </>
      )}
    </>
  );
}
