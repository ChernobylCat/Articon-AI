import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import PrelineScript from "@/components/PrelineScript";
import { cn } from "@/lib/utils";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import ClerkClientProvider from "@/providers/ClerkClientProvider";
import TrpcClientProvider from "@/providers/TrpcClientProvider";
import { Analytics } from "@vercel/analytics/react";

const IBMPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex",
});

export const metadata: Metadata = {
  title: "Articon AI",
  description: "A beautiful icon generation using AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkClientProvider>
        <body className={cn(IBMPlex.className)}>
          <Toaster />
          <TrpcClientProvider>{children}</TrpcClientProvider>
          <Analytics />
        </body>
        <PrelineScript />
      </ClerkClientProvider>
    </html>
  );
}
