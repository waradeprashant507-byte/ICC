import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import "./globals.css";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata = {
  title: "ICC | Industrial Construction, Engineering & Project Management",
  description:
    "Industrial civil construction, engineering and project management solutions for complex projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-white font-[family-name:var(--font-body)] text-[#1f2a37] antialiased">
        <Header />
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}