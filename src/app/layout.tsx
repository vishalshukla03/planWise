"use client";

import "./globals.css";
import Navbar from "@/components/NavBar";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="pt-18" >{children}</main>
      </body>
    </html>
  );
}