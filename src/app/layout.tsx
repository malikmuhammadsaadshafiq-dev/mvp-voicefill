import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VoiceFill - Hands-Free Form Filling",
  description: "Fill web forms hands-free using browser-native speech recognition with intelligent field mapping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="aurora-bg" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}