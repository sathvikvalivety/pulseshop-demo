import type { AppProps } from "next/app";
import Head from "next/head";
import "@/styles/globals.css";
import DemoBanner from "@/components/DemoBanner";
import Navbar from "@/components/Navbar";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>PulseShop — Authorized Security Demo Storefront</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Intentionally references public/analytics.js containing a synthetic demo secret */}
        <script src="/analytics.js" />
      </Head>
      <DemoBanner />
      <Navbar />
      <Component {...pageProps} />
      <footer className="footer">
        PulseShop v0.9.1 &middot; Authorized Security Demo &middot; Synthetic Data Only &middot; Built for SecureForge Validation
      </footer>
    </>
  );
}
