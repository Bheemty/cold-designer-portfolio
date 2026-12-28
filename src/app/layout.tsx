import type { Metadata, Viewport } from "next";
import {
  Geist,
  Geist_Mono,
  Gochi_Hand,
  Inter_Tight,
  Newsreader,
  Patrick_Hand,
  Poppins,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";
import CommandPalette from "@/components/layout/CommandPalette";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AskCold from "@/components/ask-cold/AskCold";
import { ThemeProvider } from "@/context/ThemeContext";
import { ColdGlassFilterDefs } from "@/components/ui/ColdGlassSurface";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const gochiHand = Gochi_Hand({
  variable: "--font-gochi-hand",
  subsets: ["latin"],
  weight: "400",
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin"],
  weight: "400",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b0f" },
    { media: "(prefers-color-scheme: light)", color: "#FDFDFD" },
  ],
};

export const metadata: Metadata = {
  title: "Taye Abolarin (Cold Designer) — Product Designer & AI-Assisted Design Engineer",
  description:
    "Product Designer & AI-Assisted Design Engineer based in Lagos. I design thoughtful digital experiences and bring them to life through AI-powered development.",
  keywords: [
    "Product Designer",
    "AI-Assisted Design Engineer",
    "UI/UX Designer",
    "Creative Developer",
    "Interaction Designer",
    "Product Experience Designer",
    "Design Systems Designer",
    "AI-Assisted Prototyping",
    "Cold Designer",
    "Taye Abolarin",
  ],
  authors: [{ name: "Taye Abolarin (Cold Designer)" }],
  creator: "Taye Abolarin",
  openGraph: {
    title: "Taye Abolarin (Cold Designer) — Product Designer & AI-Assisted Design Engineer",
    description:
      "Product Designer & AI-Assisted Design Engineer based in Lagos. I design thoughtful digital experiences and bring them to life through AI-powered development.",
    url: "https://cold-designer-portfolio.vercel.app",
    siteName: "Cold Designer Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taye Abolarin (Cold Designer) — Product Designer & AI-Assisted Design Engineer",
    description:
      "Product Designer & AI-Assisted Design Engineer based in Lagos. I design thoughtful digital experiences and bring them to life through AI-powered development.",
    creator: "@taye_abolarin2",
  },
  icons: {
    icon: "/images/cold-designer-avatar.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${poppins.variable} ${interTight.variable} ${gochiHand.variable} ${patrickHand.variable} h-full antialiased dark`}
    >
      <head>
        {/* Anti-flash synchronous theme initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('cold-designer-theme');
                  var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                  if (theme === 'light') {
                    document.documentElement.classList.add('theme-light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('theme-light');
                  }
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                  document.documentElement.classList.add('dark');
                }
                try {
                  var heroRevealed = sessionStorage.getItem('cold_designer_hero_revealed');
                  if (heroRevealed === 'true') {
                    document.documentElement.setAttribute('data-hero-revealed', 'true');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary,#090b0f)] text-[var(--text-primary,#f2f1ec)] selection:bg-[var(--accent,#a9ddf0)] selection:text-[var(--bg-primary,#090b0f)]">
        <ThemeProvider>
          <SmoothScroll>
            <ColdGlassFilterDefs />
            <CustomCursor />
            <CommandPalette />
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <AskCold />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
