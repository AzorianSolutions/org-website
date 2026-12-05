"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Paper, Stack, Typography} from "@mui/material";
import IntroImage from "@/assets/img/contact-us.webp";

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Contact Us</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Stack spacing={2}>
                            <Typography variant="h2" className="sectionHeader">Let’s find your solution.</Typography>
                            <Typography>Whether you are planning a new project, troubleshooting an existing system, or
                                simply exploring your options, we welcome the opportunity to help. You do not need to
                                have all the technical details figured out before reaching out.</Typography>
                            <Paper variant="outlined" sx={{p: 3}}>
                                <Stack spacing={2}>
                                    <Typography variant="h2" sx={{fontSize: "1.25rem"}}>Email us</Typography>
                                    <Box><Typography variant="h3"
                                                     sx={{fontSize: "1rem", fontWeight: 600}}>Sales &amp; Support
                                        Inquiries</Typography><Typography component="a"
                                                                          href="mailto:help@azorian.solutions" sx={{
                                        color: "primary.main",
                                        overflowWrap: "anywhere"
                                    }}>help@azorian.solutions</Typography></Box>
                                    <Box><Typography variant="h3" sx={{fontSize: "1rem", fontWeight: 600}}>Legal
                                        Inquiries</Typography><Typography component="a"
                                                                          href="mailto:legal@azorian.solutions" sx={{
                                        color: "primary.main",
                                        overflowWrap: "anywhere"
                                    }}>legal@azorian.solutions</Typography></Box>
                                    <Divider/>
                                    <Typography variant="h2" sx={{fontSize: "1.25rem"}}>Call us</Typography>
                                    <Box><Typography variant="body2" color="text.secondary">United
                                        States</Typography><Typography component="a" href="tel:+13178681119"
                                                                       sx={{color: "primary.main"}}>+1 (317)
                                        868-1119</Typography></Box>
                                    <Stack direction={{xs: "column", sm: "row"}} spacing={2}>
                                        <Button href="mailto:help@azorian.solutions" variant="outlined">Send an
                                            email</Button>
                                        <Button href="tel:+13178681119" variant="outlined">Call us</Button>
                                    </Stack>
                                </Stack>
                            </Paper>
                        </Stack>
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                        <Box sx={{
                            position: "relative",
                            width: "100%",
                            mx: "auto",
                            aspectRatio: "1500 / 1000",
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 8
                        }}>
                            <Image src={IntroImage} alt="Welcoming workspace for a technical consultation" fill
                                   priority unoptimized sizes="(max-width: 900px) 100vw, 1500px"
                                   style={{objectFit: "cover"}}/>
                        </Box>
                    </Grid>
                </Grid>
                <Divider/>
                <Box sx={{textAlign: "center", mx: "auto"}}>
                    <Typography variant="h2" className="sectionHeader">Not sure which service you need?</Typography>
                    <Typography sx={{my: 2}}>Explore our consulting capabilities, or contact us directly to discuss your
                        goals, existing systems, and any challenges you are experiencing.</Typography>
                    <Button component={Link} href="/services" variant="outlined">Explore our services</Button>
                </Box>
            </Stack>
        </Container>
    );
};

export default Page;
