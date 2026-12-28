import type { Metadata } from "next";
import { Inter, Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Prime Estimator | Construction Cost Estimation & Quantity Surveying",
    template: "%s | Prime Estimator",
  },
  description:
    "Trusted construction cost estimation, Bills of Quantities (BOQ), material take-offs, and Quantity Surveying services in Sri Lanka and abroad.",
  keywords: [
    "Prime Estimator",
    "House Cost Estimation",
    "Quantity Surveying",
    "BOQ",
    "Quantity Take-off",
    "Construction Cost Consultancy Sri Lanka",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${montserrat.variable}`}
    >
      <body className="font-sans bg-white text-[#082537] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
