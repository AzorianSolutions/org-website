import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Technology Consulting Services",
    description: "Explore consulting services for wireless networks, internet connectivity, video surveillance, smart home and building automation, and technical project planning.",
    keywords: [
        "technology consulting services",
        "network consulting",
        "surveillance consulting",
        "automation consulting",
        "project planning",
    ],
    path: "/services",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
