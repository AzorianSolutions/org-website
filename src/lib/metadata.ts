import type {Metadata} from "next";

const SITE_NAME = "Azorian Solutions";

interface PageMetadataOptions {
    title: string;
    description: string;
    keywords?: string[];
    path: string;
    image?: string;
}

export function createPageMetadata({
    title, description, keywords = [], path, image,
}: PageMetadataOptions): Metadata {
    const fullTitle = `${title} - ${SITE_NAME}`;
    return {
        title,
        description,
        keywords,
        alternates: {canonical: path},
        openGraph: {
            type: "website",
            locale: "en_US",
            siteName: SITE_NAME,
            title: fullTitle,
            description,
            url: path,
            ...(image ? {images: [{url: image, width: 1200, height: 630, alt: fullTitle}]} : {}),
        },
        twitter: {
            card: image ? "summary_large_image" : "summary",
            title: fullTitle,
            description,
            ...(image ? {images: [image]} : {}),
        },
    };
}
