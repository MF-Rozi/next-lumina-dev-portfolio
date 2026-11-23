import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Space_Grotesk,
} from "next/font/google";
import { TemplateStyles } from "@/components/providers/TemplateStyles";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import {
  getActiveTemplate,
  themeConfig,
  type TemplateKey,
} from "@/config/themes";
import { getTemplateModule } from "@/templates/registry";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const templateFontClasses: Record<TemplateKey, string> = {
  "precision-grid": `${plexSans.variable} ${plexMono.variable}`,
  "digital-observatory": `${geistSans.variable} ${geistMono.variable}`,
  blueprint: `${spaceGrotesk.variable} ${plexMono.variable}`,
};

export const metadata: Metadata = {
  title: "MFR | Developer Portfolio",
  description: "Full-stack developer portfolio and project archive built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeTemplate = getActiveTemplate();
  const { Navbar, Footer } = getTemplateModule(themeConfig.activeTemplate);
  const fontClasses = templateFontClasses[themeConfig.activeTemplate];

  return (
    <html
      lang="en"
      data-template={activeTemplate.key}
      className={`${fontClasses} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <TemplateStyles />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          defaultColorMode={themeConfig.defaultColorMode}
          enableModeToggle={themeConfig.enableModeToggle}
        >
          <Navbar enableModeToggle={themeConfig.enableModeToggle} />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
