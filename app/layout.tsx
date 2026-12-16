import type { Metadata } from "next";
import { Cinzel, Oswald, Plus_Jakarta_Sans } from "next/font/google";
import { headers } from "next/headers";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSite } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const display = Cinzel({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["600", "700"],
});

const condensed = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-condensed",
  weight: ["500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSite();
  const title = site.settings.homeTitle.trim() || "Saujiyans Group of Institutions";
  const icon = site.settings.favicon || site.settings.logo || "/logo.png";
  return {
    title: {
      default: title,
      template: `%s · ${title}`,
    },
    description:
      "Dr. Kiran Saujiya Schools. Learning from the early years to Class 12, with CBSE, ICSE, and the Uttar Pradesh Board.",
    icons: { icon, apple: icon },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-pathname") ?? "";
  const admin = path.startsWith("/admin");
  const { site } = await getSite();

  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${condensed.variable}`}>
      <body className="font-sans antialiased">
        {admin ? (
          children
        ) : (
          <>
            <Header menu={site.menu} logo={site.settings.logo || "/logo.png"} />
            {children}
            <Footer brand={site.brand} exploreLinks={site.menu.footer} schoolLinks={site.menu.footerSchools} logo={site.settings.logo || "/logo.png"} />
          </>
        )}
      </body>
    </html>
  );
}
