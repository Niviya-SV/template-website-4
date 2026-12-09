import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Élise — Premium Italian Fine Dining",
  description: "Maison Élise is a fictional luxury Italian fine-dining restaurant. Timeless traditions, seasonal ingredients, extraordinary evenings.",
};
export const viewport: Viewport = { themeColor: "#211711", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
