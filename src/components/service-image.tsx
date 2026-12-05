import Image from "next/image";
import {Box} from "@mui/material";

interface ServiceImageProps {
    src: string;
    alt: string;
    priority?: boolean;
}

export default function ServiceImage({
    src,
    alt,
    priority = false,
}: ServiceImageProps) {
    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "568 / 424",
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: 3,
                lineHeight: 0,
            }}
        >
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                unoptimized
                sizes="(max-width: 900px) 100vw, 568px"
                style={{
                    objectFit: "cover",
                }}
            />
        </Box>
    );
}