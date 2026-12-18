import type { Metadata } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import {
  AppProviders,
  defaultMetadata,
  getThemeInitScript,
  siteConfig,
} from "@/setup";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: getThemeInitScript(siteConfig.defaultTheme),
          }}
        />
      </head>
      <body>
        <AppProviders defaultTheme={siteConfig.defaultTheme}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
