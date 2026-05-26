import { Exo_2, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["300", "400"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Neubodhi Website",
  description:
    "Neubodhi engineers intelligent systems across AI, robotics, autonomy, and electric platforms for real-world deployment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${exo2.variable} ${orbitron.variable} antialiased bg-[#F8F8FF] overflow-x-hidden`}
      >
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
