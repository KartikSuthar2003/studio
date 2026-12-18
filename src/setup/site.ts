import type { Metadata } from "next";
import { env } from "./env";

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  defaultTheme: typeof env.NEXT_PUBLIC_DEFAULT_THEME;
}

export const siteConfig: SiteConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  description: "Next.js App Router project setup.",
  url: env.NEXT_PUBLIC_APP_URL,
  defaultTheme: env.NEXT_PUBLIC_DEFAULT_THEME,
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};
