import "src/scss/_variables-css.scss";
import "src/scss/styles.scss";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { ReactNode } from "react";
import { Offline } from "src/components/offline/offline";
import Pwa from "src/components/pwa/pwa";
import { config } from "src/config";
import styles from "./layout.module.scss";
import { GoogleAnalytics } from "src/components/google-analytics/google-analytics";
import { config as configFa } from "@fortawesome/fontawesome-svg-core";
import { RootClientExtras } from "src/components/root-client-extras/root-client-extras";
import { ThemeContextProvider } from "src/providers/theme-context-provider";
import { Metadata, Viewport } from "next";
import { Syne, Space_Grotesk, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { defaultLocale, isLocale, type Locale } from "src/i18n";
import { getMarkdownContentByPath } from "src/utils/markdown";
import { SkipToMain } from "src/components/skip-to-main/skip-to-main";
import { NoiseBg } from "src/components/noise-bg/noise-bg";
import { Navbar } from "src/components/navbar/navbar";

configFa.autoAddCss = false;

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  weight: ["700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: config.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(config.baseUrl),
  title: config.title,
  description: config.description,
  openGraph: {
    title: config.title,
    siteName: config.title,
    url: config.baseUrl,
    type: "website",
    images: [
      {
        url: config.websiteImage.url,
        width: config.websiteImage.width,
        height: config.websiteImage.height,
      },
    ],
  },
  twitter: {
    title: config.title,
    description: config.description,
    images: [
      {
        url: config.websiteImage.url,
        width: config.websiteImage.width,
        height: config.websiteImage.height,
        alt: config.websiteImage.alt,
      },
    ],
    card: "summary_large_image",
    site: config.twitterId,
  },
  manifest: config.manifest,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const locale = await getLocale();
  const htmlLang: Locale = isLocale(locale) ? locale : defaultLocale;
  const messages = await getMessages();
  const cookiePolicyPath = `${config.folders.contents}/cookie-policy.md`;
  const cookiePolicyContent = getMarkdownContentByPath(
    cookiePolicyPath,
    htmlLang,
  );

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      style={{
        ["--font-family-display" as string]: syne.style.fontFamily,
        ["--font-family-title" as string]: spaceGrotesk.style.fontFamily,
        ["--font-family-text" as string]: inter.style.fontFamily,
      }}
    >
      <head>
        <GoogleAnalytics />
      </head>
      <body
        className={`${syne.className} ${spaceGrotesk.className} ${inter.className}`}
      >
        <SkipToMain />
        <div className="nolan-imax-frame">
          <NextIntlClientProvider messages={messages}>
            <ThemeContextProvider>
              <Navbar />
              <main className={styles.mainContent} id="main-content">
                {children}
                <Offline />
              </main>
              <Pwa />
              <NoiseBg />
              <RootClientExtras cookiePolicyContent={cookiePolicyContent} />
            </ThemeContextProvider>
          </NextIntlClientProvider>
        </div>
      </body>
    </html>
  );
}
