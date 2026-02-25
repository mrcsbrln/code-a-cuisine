import type { Metadata } from "next";
import { Ubuntu, Quicksand } from "next/font/google";
import "./globals.css";

const ubuntu = Ubuntu({
  weight: ["400", "500", "700"],
  variable: "--font-ubuntu",
});

const quicksand = Quicksand({
  weight: ["400", "500", "700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Code a Cuisine",
  description: "AI-Powered recipe generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ubuntu.variable} ${quicksand.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
