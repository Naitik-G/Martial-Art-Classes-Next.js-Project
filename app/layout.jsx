import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  // Basic Metadata
  title: {
    default: "Martivo - Premier Martial Arts Training Center",
    template: "%s | Martivo Martial Arts"
  },
  description: "Transform your life through martial arts at Martivo. Expert instructors, modern facilities, and programs for all ages and skill levels. Join 1,500+ happy students today!",
  
  // Keywords for SEO
  keywords: [
    "martial arts",
    "karate classes",
    "self-defense training",
    "martial arts school",
    "kickboxing",
    "dojo training",
    "kata techniques",
    "martial arts near me",
    "kids martial arts",
    "adult martial arts",
    "martial arts programs",
    "martial arts instructors"
  ],
  
  // Author and Creator
  authors: [{ name: "Martivo" }],
  creator: "Martivo Martial Arts",
  publisher: "Martivo",
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://martivo.com",
    siteName: "Martivo Martial Arts",
    title: "Martivo - Premier Martial Arts Training Center",
    description: "Transform your life through martial arts at Martivo. Expert instructors, modern facilities, and programs for all ages and skill levels.",
    images: [
      {
        url: "/homeImg.png",
        width: 1200,
        height: 630,
        alt: "Martivo Martial Arts Training Center",
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    site: "@martivo",
    creator: "@martivo",
    title: "Martivo - Premier Martial Arts Training Center",
    description: "Transform your life through martial arts at Martivo. Expert instructors, modern facilities, and programs for all ages and skill levels.",
    images: ["/twitter-image.jpg"],
  },
  
  // Verification (add your actual verification codes)
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  
  // Alternative Languages (if you have multiple language versions)
  alternates: {
    canonical: "https://martivo.com",
    languages: {
      'en-US': 'https://martivo.com',
      // 'es-ES': 'https://martivo.com/es',
      // 'fr-FR': 'https://martivo.com/fr',
    },
  },
  
  // App Links (if you have mobile apps)
  // appLinks: {
  //   ios: {
  //     url: 'martivo://app',
  //     app_store_id: 'app_store_id',
  //   },
  //   android: {
  //     package: 'com.martivo.app',
  //     app_name: 'Martivo',
  //   },
  // },
  
  // Category
  category: "Sports & Fitness",
  
  // Classification
  classification: "Martial Arts Training",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Additional Meta Tags */}
        <meta name="theme-color" content="#F97316" />
        <meta name="color-scheme" content="light" />
        <meta name="format-detection" content="telephone=no" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Preconnect to external domains for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main id="main-content" role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}