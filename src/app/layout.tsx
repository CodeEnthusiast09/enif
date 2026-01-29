import type { Metadata } from "next";
import { axiforma } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enif",
  description: "CredPal frontend assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${axiforma.className} antialiased`}>{children}</body>
    </html>
  );
}
