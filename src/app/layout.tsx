import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Starkville Code Challenge",
  description: "Citation-first Starkville code violation review workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
