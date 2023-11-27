import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/0.0.1";
import { ScrollProvider } from "@/context";
const cairo = Cairo({ subsets: ["arabic"] });
import Providers from "./providers";
export const metadata: Metadata = {
  title: "Abdulkareem Sasah",
  description: "Full Stack Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`dark ${cairo.className}`}>
      <body className="bg-background text-foreground">
        <Providers>
          <ScrollProvider>
            <Navbar />
            {children}
          </ScrollProvider>
        </Providers>
      </body>
    </html>
  );
}
