import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanusi Ahmed Oluwafemi | Banking, Technology & Innovation",
  description:
    "Professional portfolio of Sanusi Ahmed Oluwafemi — banking professional, software developer and AI automation enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

