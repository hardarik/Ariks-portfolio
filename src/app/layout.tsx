import type { Metadata } from "next";
import { Press_Start_2P, VT323, Pixelify_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import StarBackground from "@/components/StarBackground";
import "./globals.css";

const pressStart = Press_Start_2P({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const vt323 = VT323({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Arik Saha — Pixel Dev Portfolio",
  description:
    "Enter the pixel world of Arik Saha — a Computer Science Engineer building modern web experiences. Explore projects, skills, and quests in a retro RPG-style portfolio.",
  keywords: [
    "Arik Saha",
    "Pixel Portfolio",
    "Developer",
    "React",
    "Frontend",
    "RPG Portfolio",
    "Retro",
  ],
  authors: [{ name: "Arik Saha" }],
  creator: "Arik Saha",
  openGraph: {
    title: "Arik Saha — Pixel Dev Portfolio",
    description: "Enter the pixel world. Explore quests, skills, and projects.",
    type: "website",
    locale: "en_US",
    siteName: "Arik Saha Portfolio",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${vt323.variable} ${pixelify.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen scanlines">
        <ThemeProvider>
          <StarBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
