import type {
  Metadata,
} from "next";
import type {
  ReactNode,
} from "react";

import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://waligran.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  applicationName: "WaliGran",

  authors: [
    {
      name: "WaliGran",
      url: siteUrl,
    },
  ],

  creator: "WaliGran",
  publisher: "WaliGran",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<RootLayoutProps>) {
  return children;
}