import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Ajwa Tours & Travels | Hajj & Umrah from Chennai", description: "Thoughtful Hajj, Umrah and Ziyarat journeys from Chennai." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
