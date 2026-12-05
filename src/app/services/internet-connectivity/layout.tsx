import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Internet Connectivity & Network Engineering",
    description: "Get help with internet provider selection, rural connectivity, wired and wireless network design, performance troubleshooting, and connection reliability.",
    keywords: [
        "internet connectivity consulting",
        "rural internet",
        "ISP selection",
        "network engineering",
        "fiber connectivity",
        "fixed wireless",
        "point-to-point wireless",
        "internet failover",
    ],
    path: "/services/internet-connectivity",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
