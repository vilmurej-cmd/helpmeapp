import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "HELP ME — AI Tech Support for Seniors", description: "The most patient tech support you'll ever meet. Always free." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-white text-[#1A1A2E] font-sans text-[22px]">{children}</body></html>; }
