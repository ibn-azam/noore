import { CartProvider } from "@/components/CartProvider";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import NooreIntro from "@/components/NooreIntro";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  metadataBase: new URL(process.env.BETTER_AUTH_URL),

  title: {
    default: "Noore | Discover Your Signature Scent",
    template: "%s | Noore",
  },

  description:
    "Discover elegant fragrances with Noore. Explore luxury perfumes and find your signature scent.",

  keywords: [
    "Noore",
    "perfume shop",
    "luxury perfumes",
    "buy perfume online",
    "fragrances Bangladesh",
  ],

  openGraph: {
    title: "Noore | Discover Your Signature Scent",
    description:
      "Discover elegant fragrances and find your signature scent with Noore.",
    url: (process.env.BETTER_AUTH_URL),
    siteName: "Noore",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Noore Luxury Perfumes",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Noore | Discover Your Signature Scent",
    description: "Discover elegant fragrances with Noore.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable}`}>
        <NooreIntro/>
        <CartProvider>
          <main>{children}</main>
          <Toaster position="top-right" richColors />
        </CartProvider>
      </body>
    </html>
  );
}