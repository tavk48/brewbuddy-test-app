import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrewBuddy — Test App",
  description: "Track your fermentation journey",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}