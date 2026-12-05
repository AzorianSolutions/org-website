import type {Metadata} from "next";
import {createPageMetadata} from "@/lib/metadata";
import {Geist, Geist_Mono} from "next/font/google";
import React from "react";
import Providers from "./providers";
import CookieYesLoader from "./cookieyes-loader";
import "./global.scss";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    ...createPageMetadata({
        title: "Technical Consulting & Technology Solutions",
        description: "Azorian Solutions provides residential and commercial technical consulting for Wi-Fi, internet connectivity, surveillance, automation, and technical projects.",
        keywords: [
            "technical consulting",
            "technology consulting",
            "residential technology",
            "commercial technology",
            "systems integration",
        ],
        path: "/",
    }),
    metadataBase: new URL("https://azorian.solutions"),
    title: {
        default: "Technical Consulting & Technology Solutions - Azorian Solutions",
        template: "%s - Azorian Solutions",
    },
    applicationName: "Azorian Solutions",
    robots: {index: true, follow: true},
};

export default function RootLayout({children}: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
        <body>
        <CookieYesLoader/>
        <Providers>
            {children}
        </Providers>
        </body>
        </html>
    );
}