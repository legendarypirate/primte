import type { Metadata, Viewport } from "next";
import Header from "@/components/web/Header";
import Footer from "@/components/web/Footer";
import HashHandler from "@/components/web/HashHandler";
import { AuthProvider } from "@/components/web/providers/AuthProvider";
import { RegisterProvider } from "@/components/web/providers/RegisterProvider";
import "./site.css";

export const metadata: Metadata = {
  title: { default: "Prime — Практик буудлагын спортын клуб", template: "%s — Prime" },
  description:
    "Prime Practical Shooting Club: IPSC Action Air Mongolia. Туршилтын буудлага, гишүүнчлэлийн сургалт (Course 1, 2), жуниор хөтөлбөр, клубын тэмцээн.",
};

export const viewport: Viewport = { themeColor: "#0B0C0E" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn">
      <head>
        {/* Inline styles reference these families by name, so they are loaded as plain Google Fonts. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <AuthProvider>
          <RegisterProvider>
            <div style={{ fontFamily: "Inter, system-ui, sans-serif", color: "#E8E9EC", background: "#0B0C0E", minHeight: "100vh", padding: 0, boxSizing: "border-box" }}>
              <Header />
              <main id="main">{children}</main>
              <Footer />
            </div>
            <HashHandler />
          </RegisterProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
