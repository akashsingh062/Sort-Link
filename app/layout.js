import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  metadataBase: new URL('https://sortlink.vercel.app'), // Update this to your actual production domain
  title: {
    default: "SortLink | The Smartest Free URL Shortener",
    template: "%s | SortLink"
  },
  description: "Shorten, track, and manage your links effortlessly with SortLink. The fastest, most reliable URL shortener for creators, marketers, and businesses.",
  keywords: ["URL shortener", "link shortener", "custom links", "link tracking", "free url shortener", "manage links", "SortLink"],
  authors: [{ name: "Akash Singh" }],
  creator: "Akash Singh",
  publisher: "SortLink",
  openGraph: {
    title: "SortLink | The Smartest Free URL Shortener",
    description: "Shorten, track, and manage your links effortlessly with SortLink. The fastest, most reliable URL shortener for creators, marketers, and businesses.",
    url: "https://sortlink.vercel.app", // Update to your domain
    siteName: "SortLink",
    images: [
      {
        url: "/logo.png", // Using the logo.png present in public
        width: 1200,
        height: 630,
        alt: "SortLink - Free URL Shortener",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SortLink | The Smartest Free URL Shortener",
    description: "Shorten, track, and manage your links effortlessly with SortLink.",
    images: ["/logo.png"], 
  },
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
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${outfit.variable} antialiased bg-slate-50 text-slate-900`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
