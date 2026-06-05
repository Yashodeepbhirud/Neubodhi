import { Exo_2, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "NeuBodhi",
  description:
    "NeuBodhi drives innovation in AI and robotics to solve complex engineering challenges.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${exo2.variable} ${orbitron.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-body antialiased bg-surface overflow-x-hidden"
      >
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
