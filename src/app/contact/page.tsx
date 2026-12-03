"use client";
import * as React from "react";
import Image from "next/image";
import {
    Box, Container, Stack, Grid, Typography
} from '@mui/material';
import ContactUsPhoto1 from "@/assets/img/contact-us-img1.jpg";

const Page = () => {
    return (
        <>
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Contact Us
                        </Typography>
                    </Box>
                    <Grid container spacing={2}>
                        <Grid size={{sm: 12, md: 6}}>
                            <Stack spacing={4}>
                                <Stack spacing={1}>
                                    <Typography variant="h2" className="pageSubHeader">
                                        Reach Us By Email
                                    </Typography>
                                    <Typography variant="h3" className="pageSubHeader">
                                        Sales &amp; Support Inquiries
                                    </Typography>
                                    <p><a href={'mailto:help@azorian.solutions'}>help@azorian.solutions</a></p>
                                    <Typography variant="h3" className="pageSubHeader">
                                        Legal Inquiries
                                    </Typography>
                                    <p><a href={'mailto:legal@azorian.solutions'}>legal@azorian.solutions</a></p>
                                </Stack>
                                <Stack spacing={1}>
                                    <Typography variant="h2" className="pageSubHeader">
                                        Reach Us By Phone
                                    </Typography>
                                    <Typography variant="h3" className="pageSubHeader">
                                        United States
                                    </Typography>
                                    <p><a href={'tel:+13178681119'}>+1 (317) 868-1119</a></p>
                                </Stack>
                            </Stack>
                        </Grid>
                        <Grid size={{sm: 12, md: 6}}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'block',
                                    width: '100%',
                                    maxWidth: '568px',
                                    aspectRatio: '568 / 400',
                                    lineHeight: 0,
                                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))',
                                    maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                }}
                            >
                                <Image
                                    src={ContactUsPhoto1}
                                    alt="Contact Us Page Photo"
                                    width={568}
                                    height={400}
                                    priority
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain',
                                    }}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
