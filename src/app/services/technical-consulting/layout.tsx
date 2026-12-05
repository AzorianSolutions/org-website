import type {Metadata} from "next";
import type {ReactNode} from "react";
import {createPageMetadata} from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
    title: "Technical Consulting & Project Planning",
    description: "Turn technical challenges into practical plans with technology assessment, infrastructure design, solution selection, project coordination, and guidance.",
    keywords: [
        "technical consulting",
        "technology assessment",
        "infrastructure planning",
        "solution design",
        "project coordination",
        "implementation guidance",
    ],
    path: "/services/technical-consulting",
});

export default function Layout({children}: {children: ReactNode}) {
    return children;
}
