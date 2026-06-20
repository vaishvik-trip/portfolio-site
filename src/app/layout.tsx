import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vaishvik Tripathi | SDE II Portfolio",
  description:
    "Portfolio of Vaishvik Tripathi, SDE II focused on fintech systems, lending platforms, and payment infrastructure.",
  keywords: [
    "Vaishvik Tripathi",
    "SDE II",
    "Next.js portfolio",
    "fintech engineer",
    "NBFC systems",
    "lending platforms",
    "payments engineering",
    "Mumbai software engineer",
  ],
  authors: [{ name: "Vaishvik Tripathi" }],
  openGraph: {
    title: "Vaishvik Tripathi | SDE II Portfolio",
    description:
      "Full Stack Engineer specializing in scalable financial systems, lending platforms, and payments.",
    type: "website",
    locale: "en_IN",
    siteName: "Vaishvik Tripathi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaishvik Tripathi | SDE II Portfolio",
    description:
      "Results-driven engineer building resilient fintech systems across frontend, backend, and infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
