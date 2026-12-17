import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kirant Hotel & Resort — A Legendary Welcome Every Time",
  description:
    "Nestled in the heart of the Himalayan foothills, Kirant Hotel is a modern luxury retreat where adventure and elegance exist in perfect harmony.",
  keywords: "Kirant Hotel, Himalayan resort, luxury hotel Nepal, mountain retreat",
  openGraph: {
    title: "Kirant Hotel & Resort",
    description: "Each moment is different and that makes them unique.",
    url: "https://kirant.webxnepal.com",
    siteName: "Kirant Hotel",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
