import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BottomNavBar } from "@/components/layout/BottomNavBar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mindflow",
  description: "Organize seu dia a dia com foco, leveza e disciplina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-gray-50 flex flex-col min-h-screen`}>
        <main className="flex-grow w-full max-w-lg mx-auto py-8 px-4 pb-20">
          {children}
        </main>
        <BottomNavBar />
      </body>
    </html>
  );
}
