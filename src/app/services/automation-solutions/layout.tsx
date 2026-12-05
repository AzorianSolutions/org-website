import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Smart Home & Building Automation",
    description: "Explore residential and commercial automation consulting for lighting, climate controls, sensors, centralized monitoring, and integrated security systems.",
    keywords: [
        "smart home consulting",
        "building automation",
        "lighting control",
        "HVAC automation",
        "sensor automation",
        "IoT integration",
        "self-monitored security",
    ],
    path: "/services/automation-solutions",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
