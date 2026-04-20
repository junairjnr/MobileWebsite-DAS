import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/app/utils/ButtonComponent"; // ← Make sure this path is correct

// Font Configuration
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PhoneZone — Premium Mobile Store | Malappuram",
  description:
    "Your one-stop mobile shop in Malappuram for genuine smartphones, accessories, chargers, AirPods & more. Best prices • Wholesale & Retail • Easy EMI available.",
  keywords: [
    "mobile shop malappuram",
    "smartphones kerala",
    "iphone wholesale malappuram",
    "samsung wholesale kerala",
    "emi phones malappuram",
    "mobile accessories malappuram",
    "phonezone malappuram",
  ],
  authors: [{ name: "PhoneZone" }],
  openGraph: {
    title: "PhoneZone — Premium Mobile Store Malappuram",
    description: "Genuine mobiles & accessories at best prices with easy EMI.",
    images: [{ url: "/og-image.jpg" }], // Add later if you have one
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-screen bg-[#0a0a12] text-white font-dm">
        {children}

        {/* Floating WhatsApp Button */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
