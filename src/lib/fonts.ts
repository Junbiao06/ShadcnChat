import { Geist, Geist_Mono, Playwrite_NZ } from "next/font/google";

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const playwrite_NZ = Playwrite_NZ({
  variable: "--font-playwrite-NZ",
});
