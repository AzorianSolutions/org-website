import * as React from "react";
import {Link, Paper, Stack, Typography} from "@mui/material";

interface IconPaperProps {
    className?: string;
    icon: React.ElementType;
    title: string;
    content: string;
    linkURL?: string;
    linkText?: string;
}

const IconPaper: React.FC<IconPaperProps> = ({icon: IconComponent, title, content, className, linkURL, linkText}) => {

    return (
        <>
            <Paper elevation={5} className={className} sx={{padding: 2, width: '100%', minHeight: 300}}>
                <Stack spacing={4} sx={{pt: 2, alignItems: 'center'}}>
                    <IconComponent sx={{fontSize: '6rem'}}/>
                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 700,
                            fontSize: '1.4rem',
                            letterSpacing: '.05rem',
                            textAlign: 'center',
                            mb: 3,
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            fontSize: '0.9rem',
                            textAlign: 'center',
                        }}
                    >
                        {content}
                    </Typography>
                    {linkURL && (
                        <Link href={linkURL} title={linkText}>{linkText}</Link>
                    )}
                </Stack>
            </Paper>
        </>
    )
}

export default IconPaper;
