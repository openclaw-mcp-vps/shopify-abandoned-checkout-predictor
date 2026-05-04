import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Checkout Predictor — Stop Abandonment Before It Happens",
  description: "ML-powered real-time checkout abandonment prediction for Shopify stores. Trigger interventions automatically and recover lost revenue."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ce29e70c-37e0-497a-9af8-92efb13ec569"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
