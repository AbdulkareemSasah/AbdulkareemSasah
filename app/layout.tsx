import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/0.0.1";
import { ScrollProvider } from "@/context";
const cairo = Cairo({ subsets: ["arabic"] });
import Providers from "./providers";
import Footer from "@/components/0.0.1/footer";
export const metadata: Metadata = {
  title: "Abdulkareem Sasah",
  description: "Full Stack Developer",
};
import { navItems, global, socialLinks } from "@/data";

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
            <Navbar
              name={global.name}
              navItems={navItems}
              linkToChat={global.linkToChat}
            />
            {children}
            <Footer name={global.name} socialLinks={socialLinks} />
          </ScrollProvider>
        </Providers>
      </body>
    </html>
  );
}
