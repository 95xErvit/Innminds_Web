import type { Metadata } from "next";
import { myFont, subtitleFont, subtitleFont2 } from "@/utils/customFonts";
import { WhatsappButton } from "./ui/WhatsappButton";
import { SmoothScroll } from "./ui/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "InnMinds",
  description: "¡Convirtiendo ideas en grandes exitos!",
};

export default function RootLayout({
  children,
  }: {
    children: React.ReactNode
  }) {

  return (
    <html lang="en">
      <body className={`${myFont.variable} ${subtitleFont.variable} ${subtitleFont2.variable}`}> 
        <SmoothScroll/>
        {children}
        <WhatsappButton/>
      </body>
    </html>
     
  );
}
