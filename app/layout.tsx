import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruang Desy — Belajar Python, Bercerita, dan Berkarya",
  description:
    "Website personal branding Desy: catatan belajar Python, hobi menggambar dan menulis cerita, serta proyek Sean Asisten.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF6F0] text-[#1B2A4A] font-sans selection:bg-[#8C3B2B]/15 selection:text-[#8C3B2B]">
        {children}
      </body>
    </html>
  );
}
