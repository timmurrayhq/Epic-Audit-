import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Epic Ads — Managed Advertising Campaigns",
  description:
    "Get transparent, upfront pricing for fully managed ad campaigns across Google, Meta, TikTok, Snapchat and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
