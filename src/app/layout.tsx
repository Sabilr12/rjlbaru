import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RJL Group",
    template: "%s | RJL Group",
  },
  description:
    "RJL Group (PT. Rumah Jahit Lestari / CV. RJL Mulya Berkarya) memproduksi wearpack coverall FRC (Flame Retardant Cloth) tahan api dan seragam kerja perusahaan ukuran S–5XL di Duri, Riau.",
  keywords: [
    "RJL Group",
    "RJL Grup",
    "Wearpack FRC",
    "Coverall FRC",
    "Baju Tahan Api",
    "Konveksi Wearpack Duri",
    "Konveksi Riau",
    "PT. Rumah Jahit Lestari",
    "CV. RJL Mulya Berkarya",
  ],
  icons: {
    icon: [{ url: "/logo_baru.png", type: "image/png" }],
    shortcut: "/logo_baru.png",
    apple: "/logo_baru.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#7F1D1D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-[family-name:var(--font-sans)] antialiased min-h-[100dvh] flex flex-col">
        {children}
      </body>
    </html>
  );
}
