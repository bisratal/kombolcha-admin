import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kombolcha City Administration",
  description: "Municipal administration system for Kombolcha City",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased" style={{ fontFamily: "Inter, sans-serif" }}>
        <nav className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
            <a href="/" className="text-lg font-bold text-green-600">Kombolcha Admin</a>
            <div className="flex gap-6">
              <a href="/citizens" className="text-sm font-medium text-gray-600 hover:text-gray-900">Citizens</a>
              <a href="/permits" className="text-sm font-medium text-gray-600 hover:text-gray-900">Permits</a>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
