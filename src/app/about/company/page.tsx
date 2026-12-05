"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Stack, Typography} from "@mui/material";
import MissionImage from '@/assets/img/about-company-mission.webp';
import FounderPortrait from '@/assets/img/founder-portrait.webp';

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>About Us</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Box sx={{
                            position: "relative",
                            width: "100%",
                            mx: "auto",
                            aspectRatio: "1000 / 790",
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 8
                        }}>
                            <Image src={MissionImage} alt="Technical planning and collaborative problem-solving" fill
                                   priority unoptimized sizes="(max-width: 900px) 100vw, 1000px"
                                   style={{objectFit: "cover"}}/>
                        </Box>
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                        <Stack spacing={2}>
                            <Typography variant="h2" className="sectionHeader">Our Mission</Typography>
                            <Typography>Our mission is to deliver practical technology solutions that meet or exceed our
                                clients&apos; expectations. We believe the best solution is not necessarily the most
                                complex or expensive one, but the one that achieves the right balance of reliability,
                                capability, and cost-effectiveness.</Typography>
                            <Typography>Drawing on decades of experience across multiple technical disciplines, we
                                approach each challenge with curiosity, creativity, and a commitment to continuous
                                learning. We take the time to understand what matters to our clients before recommending
                                a direction.</Typography>
                            <Typography>Client satisfaction is at the heart of what we do. Our goal is to help you make
                                confident technology decisions and achieve results that deliver lasting
                                value.</Typography>
                            <Typography sx={{fontWeight: 600}}>Simply put, if you&apos;re not happy, we&apos;re not
                                happy.</Typography>
                        </Stack>
                    </Grid>
                </Grid>
                <Divider/>
                <Grid container spacing={4} sx={{alignItems: "start"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Stack spacing={2}>
                            <Typography variant="h2" className="sectionHeader">Our Background</Typography>
                            <Typography>Azorian Solutions draws on decades of experience across software,
                                infrastructure, and telecommunications. Our founder and president, Matt Scott, brings a
                                particularly broad technical perspective shaped by a career spanning both digital
                                systems and physical infrastructure.</Typography>
                            <Typography>Matt began his career in interactive media and web development, contributing to
                                projects for organizations including PepsiCo, Tropicana, Cap&apos;n Crunch, The Quaker
                                Oats Company, Rice-A-Roni, Lionel Trains, the Eiteljorg Museum, Hudson Institute, and
                                Cummins.</Typography>
                            <Typography>He went on to specialize in software engineering and hosting infrastructure
                                management, developing custom business applications in banking, telehealth, laboratory
                                automation, digital signage, and education while managing computing infrastructure
                                supporting business and client operations.</Typography>
                            <Typography>His career then expanded into telecommunications construction, where he gained
                                hands-on experience installing and troubleshooting cellular radio network equipment on
                                communications towers.</Typography>
                            <Typography>Nearly a decade in the wireless Internet service provider (WISP) industry
                                followed, encompassing RF propagation mapping, telecommunications site selection,
                                contract negotiation, tower and fiber construction, network engineering, and wireless
                                network design and troubleshooting.</Typography>
                            <Typography>Today, Matt continues his professional work in private equity lending while
                                applying his multidisciplinary experience to technical consulting projects. This
                                combination of experience helps Azorian Solutions evaluate technology challenges from
                                multiple perspectives and identify practical paths forward.</Typography>
                        </Stack>
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                        <Box sx={{position: "relative", width: "100%", maxWidth: 568, mx: "auto", lineHeight: 0}}>
                            <Image src={FounderPortrait} alt="Matt Scott, founder and president of Azorian Solutions"
                                   priority
                                   style={{display: "block", width: "100%", height: "auto", objectFit: "contain"}}/>
                        </Box>
                    </Grid>
                </Grid>
                <Divider/>
                <Box sx={{textAlign: "center", mx: "auto"}}>
                    <Typography variant="h2" className="sectionHeader">Put our experience to work for you.</Typography>
                    <Typography sx={{my: 2}}>Whether you have a specific technical challenge or need help identifying
                        the right direction, we welcome the opportunity to discuss your needs.</Typography>
                    <Button component={Link} href="/services" variant="outlined">Explore our services</Button>
                </Box>
            </Stack>
        </Container>
    );
};

export default Page;
