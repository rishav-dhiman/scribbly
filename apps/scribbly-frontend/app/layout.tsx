import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";

// Caveat powers the sticker notes and hand-written annotations across the site
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://scribbly-board.vercel.app",
  ),
  title: "Scribbly — Collaborative Whiteboard & Live Sketching",
  description:
    "A hand-drawn collaborative whiteboard for diagrams, wireframes, and architecture chats—shared live in a room.",
  openGraph: {
    siteName: "Scribbly",
    title: "Scribbly — Collaborative Whiteboard & Live Sketching",
    description:
      "A hand-drawn collaborative whiteboard for diagrams, wireframes, and architecture chats—shared live in a room.",
    type: "website",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Scribbly — Real-Time Collaborative Whiteboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scribbly — Collaborative Whiteboard & Live Sketching",
    description:
      "A hand-drawn collaborative whiteboard for diagrams, wireframes, and architecture chats—shared live in a room.",
    images: ["/og.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${caveat.variable} h-full antialiased`}
    >
      {/* Extensions inject attributes (e.g. ColorZilla's cz-shortcut-listen); ignore that hydration noise */}
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
