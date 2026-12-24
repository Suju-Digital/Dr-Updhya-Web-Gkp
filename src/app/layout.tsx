import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { StructuredData } from "@/components/site/StructuredData";
import { clinic } from "@/lib/clinic";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const title = "Dr. Upadhyay Hair Clinic, Gorakhpur | Hair Doctor & Dermatologist";
const description =
  "Hair and scalp clinic in Taramandal, Gorakhpur. Care for hair fall, thinning, dandruff and regrowth. Rated 4.7 on Google. Book a clinic visit.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: [
    "Dr. Upadhyay Hair Clinic",
    "Hair fall doctor in Gorakhpur",
    "Best hair fall doctor in Gorakhpur",
    "Hair fall treatment in Gorakhpur",
    "Dermatologist in Gorakhpur",
    "Hair treatment in Gorakhpur",
    "Best hair treatment in Gorakhpur",
    "Hair loss treatment",
    "Baldness in women",
    "Baldness in young age",
    "Hair loss in women",
    "Thin hair",
    "Hair care",
    "Pimples treatment",
    "Vitiligo",
  ],
  icons: {
    icon: "/images/clinic-logo-mark.png?v=2",
    apple: "/images/clinic-logo-mark.png?v=2",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: clinic.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/dr-upadhyay-clinic.jpg",
        width: 1020,
        height: 1020,
        alt: "Dr. Vaibhaw Upadhyay at Dr. Upadhyay Hair Clinic, Taramandal, Gorakhpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/dr-upadhyay-clinic.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background font-sans text-foreground antialiased"
      >
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
