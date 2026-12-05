import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Wi-Fi Design & Consulting",
    description: "Professional Wi-Fi network design, coverage analysis, troubleshooting, optimization, and network management for residential and commercial environments.",
    keywords: [
        "Wi-Fi consulting",
        "wireless network design",
        "mesh Wi-Fi",
        "RF interference analysis",
        "Wi-Fi troubleshooting",
        "outdoor Wi-Fi",
        "network management",
    ],
    path: "/services/wifi-solutions",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
