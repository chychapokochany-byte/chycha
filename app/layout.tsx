import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Tracker Game — Твой путь к B2",
  description: "Микрообучение английскому для русскоговорящих (A2 → B2)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
