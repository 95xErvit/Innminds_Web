import type { Metadata } from "next";
import { myFont, subtitleFont, subtitleFont2 } from "@/utils/customFonts";
import { WhatsappButton } from "./ui/WhatsappButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "INNMINDS SAS",
  description: "Innova, descubre, abre tu mente",
};

export default function RootLayout({
  children,
  }: {
    children: React.ReactNode
  }) {

  return (
    <html lang="en">
      <body className={`${myFont.variable} ${subtitleFont.variable} ${subtitleFont2.variable}`}> 
        {children}
        <WhatsappButton/>
      </body>
    </html>
     
  );
}
