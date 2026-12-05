import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Video Surveillance & Security Camera Consulting",
    description: "Plan and optimize video surveillance systems with guidance on IP cameras, recording, camera placement, AI-powered detection, and systems integration.",
    keywords: [
        "surveillance consulting",
        "IP camera design",
        "NVR configuration",
        "camera placement",
        "video analytics",
        "object detection",
        "systems integration",
    ],
    path: "/services/surveillance-systems",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
