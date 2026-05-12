import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FEBTEC CRM",
  description: "Technisches B2B CRM für FEBTEC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
