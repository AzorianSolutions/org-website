import type {Metadata} from "next";
import {createPageMetadata} from "@/lib/metadata";
import React from "react";
import Providers from "./providers";
import CookieYesLoader from "./cookieyes-loader";
import "./global.scss";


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
    icons: {icon: [{url: "/brand/icons/icon.svg", type: "image/svg+xml"}, {url: "/brand/icons/icon-32.png", sizes: "32x32"}], apple: "/brand/icons/icon-180.png"},
    manifest: "/manifest.webmanifest",
    robots: {index: true, follow: true},
};

export default function RootLayout({children}: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            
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