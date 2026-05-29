import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Inter_Tight } from "next/font/google";



export const metadata: Metadata = {
  title: 'Vanguard Web Agency | Professional Websites & Digital Experiences',
  description: 'Vanguard Web Agency specializes in luxurious, modern, and high-converting websites, animated experiences, and landing pages for businesses looking to stand out online.',
  keywords: ["digital agency, web design, professional websites, animated websites, landing pages, premium digital experiences, web development, UI/UX, conversion optimization, luxury websites, futuristic design"],
  openGraph: {
    "title": "Vanguard Web Agency | Professional Websites & Digital Experiences",
    "description": "Vanguard Web Agency specializes in luxurious, modern, and high-converting websites, animated experiences, and landing pages for businesses looking to stand out online.",
    "url": "https://vanguardweb.agency",
    "siteName": "Vanguard Web Agency",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/still-life-books-versus-technology_23-2150063006.jpg",
        "alt": "Sleek modern web interface mockup"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Vanguard Web Agency | Professional Websites & Digital Experiences",
    "description": "Vanguard Web Agency specializes in luxurious, modern, and high-converting websites, animated experiences, and landing pages for businesses looking to stand out online.",
    "images": [
      "http://img.b2bpic.net/free-photo/still-life-books-versus-technology_23-2150063006.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${interTight.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
