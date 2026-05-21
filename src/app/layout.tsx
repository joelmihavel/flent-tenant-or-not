import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Real or Fake? — Flent Tenant Complaints",
  description: "Can you tell real tenant complaints from fake ones? A fun game by Flent Homes.",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col relative overflow-x-hidden">
        {/* Flent wordmark nav */}
        <nav
          className="relative flex items-center justify-center"
          style={{ padding: 'clamp(16px, 3vw, 24px) clamp(20px, 4vw, 40px)' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/flent-wordmark.svg" alt="flent" width={60} height={22} style={{ objectFit: 'contain' }} />
        </nav>

        {/* Page content */}
        <div className="relative flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
