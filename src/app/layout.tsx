import type { Metadata } from "next";
import "./globals.css";

function getMetadataBase(): URL {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!raw) {
    return new URL("https://50-daysleftregistration.vercel.app");
  }
  const normalized = raw.startsWith("http://") || raw.startsWith("https://")
    ? raw
    : `https://${raw}`;
  try {
    return new URL(normalized);
  } catch {
    return new URL("https://50-daysleftregistration.vercel.app");
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "DDUECSF | Thanksgiving Program",
  description: "Register for the 50 Days Left Thanksgiving Program.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
