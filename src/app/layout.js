import { Saira } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EnquiryProvider } from "@/components/Enquiry";
import { RevealObserver } from "@/components/client-ui";
import Icon from "@/components/Icon";
import { site } from "@/lib/data";

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Masterbatch Compounding Line Manufacturer | Xtreme Machines",
    template: "%s | Xtreme Machines",
  },
  description:
    "Xtreme Machines – manufacturer & exporter of kneader based Filler & Masterbatch Compounding Lines (25–1200 kg/hr), Dispersion Kneaders, Single Shaft Shredders and Die Face Cutters. New Delhi, India.",
  keywords: [
    "masterbatch compounding line",
    "filler masterbatch machine",
    "pelletizing line",
    "dispersion kneader",
    "single shaft shredder",
    "PVC compounding line",
    "EVA filler compounding line",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={saira.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }}
        />
      </head>
      <body>
        <EnquiryProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <a
            className="wa-float"
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello, I am interested in your Masterbatch Compounding Line.")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <Icon name="whatsapp" size={28} strokeWidth={1.8} />
          </a>
        </EnquiryProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
