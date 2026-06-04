import type { Metadata } from "next";
import { Arsenal, Roboto } from "next/font/google";
import "./globals.css";

// Primary brand font — gives the site a distinctive look.
const arsenal = Arsenal({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-arsenal",
  display: "swap",
});

// Kept as a fallback for body text / wide glyph coverage.
const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kế Toán SME — Dịch Vụ Kế Toán & Thuế Trọn Gói",
  description:
    "Công ty TNHH Dịch Vụ Kế Toán SME — dịch vụ kế toán, thuế, tiền lương & BHXH trọn gói cho doanh nghiệp SME. Minh bạch, đúng hạn, tận tâm.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${arsenal.variable} ${roboto.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
