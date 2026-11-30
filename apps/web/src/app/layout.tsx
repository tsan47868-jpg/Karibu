import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import ClerkAuthGate from "@/components/ClerkAuthGate";
import ClerkClientProvider from "@/components/ClerkClientProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karibu",
  description: "Nearby places, hotels and clinics",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkClientProvider>
          <Suspense fallback={<div className="auth-gate">Loading Karibu...</div>}>
            <ClerkAuthGate>{children}</ClerkAuthGate>
          </Suspense>
        </ClerkClientProvider>
      </body>
    </html>
  );
}