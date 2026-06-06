import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono, Lora } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap"
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  title: "MediAssist | Kareem Medical Center",
  description: "Premium AI medical receptionist portfolio showcase for Kareem Medical Center.",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${lora.variable} ${jetbrains.variable}`}>{children}</body>
    </html>
  );
}
