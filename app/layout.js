import { Sora, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  metadataBase: new URL("https://studio-portfolio.example"),
  title: {
    default: "Jihoon Yoon Studio",
    template: "%s | Jihoon Yoon Studio",
  },
  description:
    "Studio-style portfolio website for small brands that need sharper positioning, stronger design, and websites that convert interest into inquiries.",
  openGraph: {
    title: "Jihoon Yoon Studio",
    description:
      "Boutique web and brand direction for small brands that need a more premium digital presence.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jihoon Yoon Studio",
    description:
      "A studio-style brand site focused on premium presentation and project inquiries.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${instrumentSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
