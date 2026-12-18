import type { Metadata, Viewport } from "next";
import { Inter, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chaitanyasahu.dev"),
  title: "Chaitanya Kumar Sahu — Full-Stack Developer & Cybersecurity Enthusiast",
  description:
    "Student at GVPT, Vizag. Full-Stack Developer specializing in React, Next.js, and Python. Builder of Raksha Alert. Experienced with VAPT, OWASP Top 10, and modern cloud architectures.",
  keywords: [
    "Chaitanya Kumar Sahu",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "Python",
    "Cybersecurity",
    "VAPT",
    "Visakhapatnam",
    "GVPT",
    "Raksha Alert",
  ],
  authors: [{ name: "Chaitanya Kumar Sahu" }],
  icons: {
    icon: "/favicon.png?v=2",
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
  openGraph: {
    type: "website",
    title: "Chaitanya Kumar Sahu — Full-Stack Developer",
    description:
      "Full-Stack Developer & Security-Focused Engineer — Open to Opportunities. Student @ GVPT, Vizag.",
    images: ["/og-image.png"],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chaitanya Kumar Sahu — Full-Stack Developer",
    description: "Full-Stack Developer & Security-Focused Engineer — Open to Opportunities.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1D68EE",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased font-sans">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
