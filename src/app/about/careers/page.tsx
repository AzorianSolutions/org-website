"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Stack, Typography} from "@mui/material";
import IntroImage from '@/assets/img/about-careers.webp';

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Careers</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Box sx={{
                            position: "relative",
                            width: "100%",
                            maxWidth: 568,
                            mx: "auto",
                            aspectRatio: "568 / 400",
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 8
                        }}>
                            <Image src={IntroImage} alt="Technical professionals collaborating on a project" fill
                                   priority unoptimized sizes="(max-width: 900px) 100vw, 568px"
                                   style={{objectFit: "cover"}}/>
                        </Box>
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                        <Stack spacing={2}>
                            <Typography variant="h2" className="sectionHeader">Working for Us</Typography>
                            <Typography>We value curiosity, practical problem-solving, and a commitment to delivering
                                quality work. We are not currently recruiting employees, but we appreciate your interest
                                in Azorian Solutions.</Typography>
                            <Typography variant="h2" className="sectionHeader">Working with Us</Typography>
                            <Typography>We welcome opportunities to connect with independent technical consultants and
                                specialists who may be interested in collaborating on future projects.</Typography>
                            <Typography>If your expertise complements our services in networking, telecommunications,
                                surveillance, automation, or other technical disciplines, we would be interested in
                                learning more about your experience and capabilities.</Typography>
                            <Box><Button component={Link} href="/contact" variant="contained">Introduce
                                yourself</Button></Box>
                        </Stack>
                    </Grid>
                </Grid>
                <Divider/>
                <Box sx={{textAlign: "center", mx: "auto"}}>
                    <Typography variant="h2" className="sectionHeader">Interested in collaborating?</Typography>
                    <Typography sx={{my: 2}}>Tell us about your technical specialties, relevant project experience, and
                        the types of engagements you are interested in.</Typography>
                    <Button component={Link} href="mailto:help@azorian.solutions" variant="outlined">Email us</Button>
                </Box>
            </Stack>
        </Container>
    );
};

export default Page;
