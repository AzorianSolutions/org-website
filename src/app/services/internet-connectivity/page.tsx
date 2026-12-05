"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Paper, Stack, Typography} from "@mui/material";
import IconPaper from "@/components/IconPaper";
import WifiIcon from "@mui/icons-material/Wifi";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import IntroImage from '@/assets/img/internet-connectivity-intro.webp';
import ApproachImage from '@/assets/img/internet-connectivity-approach.webp';

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Internet
                    Connectivity</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="h2" className="sectionHeader">Better connectivity starts with the right
                            infrastructure.</Typography>
                        <Typography sx={{my: 2}}>We help clients evaluate internet service options and develop the wired
                            and wireless infrastructure needed to make effective use of those connections, from
                            conventional business locations to rural and remote properties.</Typography>
                        <Button component={Link} href="/contact" variant="contained">Discuss your needs</Button>
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                        <Box
                            sx={{
                                position: 'relative',
                                display: 'block',
                                width: '100%',
                                height: 'auto',
                                aspectRatio: '1500 / 1125',
                                lineHeight: 0,
                                borderRadius: 2,
                                overflow: "hidden",
                                boxShadow: 8
                            }}
                        >
                            <Image
                                src={IntroImage}
                                alt="Wi-Fi Solutions Intro Photo"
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
                <Divider/>
                <Box>
                    <Typography variant="h2" className="sectionHeader">Understanding your needs</Typography>
                    <Typography sx={{mt: 2}}>An internet subscription is only one part of a dependable connection.
                        Provider limitations, local network equipment, cabling, routing, and wireless links can each
                        affect the experience. Understanding where a bottleneck occurs helps avoid spending money on
                        upgrades that do not solve it.</Typography>
                </Box>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>How we can help</Typography>
                    <Grid container spacing={3} sx={{justifyContent: "center"}}>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Internet Provider
                            Selection</Typography><Typography>Compare available providers and service technologies based
                            on coverage, throughput, latency, reliability, and recurring
                            costs.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Rural & Remote
                            Connectivity</Typography><Typography>Evaluate fixed wireless, cellular, satellite, and wired
                            alternatives where conventional broadband is limited.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Network Design &
                            Engineering</Typography><Typography>Plan switching, routing, cabling, and wireless links to
                            connect devices and systems across your premises.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Connectivity
                            Troubleshooting</Typography><Typography>Investigate local and wide-area performance issues
                            to distinguish provider problems from internal network
                            limitations.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Connection Resilience</Typography><Typography>Evaluate
                            backup connectivity and failover options when interruptions would significantly affect your
                            operations.</Typography></Paper></Grid>
                    </Grid>
                </Box>
                <Divider/>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Box
                            sx={{
                                position: 'relative',
                                display: 'block',
                                width: '100%',
                                height: 'auto',
                                aspectRatio: '1500 / 1000',
                                lineHeight: 0,
                                borderRadius: 2,
                                overflow: "hidden",
                                boxShadow: 8
                            }}
                        >
                            <Image
                                src={ApproachImage}
                                alt="Wi-Fi Solutions Approach Photo"
                                loading="lazy"
                                style={{
                                    display: 'block',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                }}
                            />
                        </Box>
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="h2" className="sectionHeader">Our approach</Typography>
                        <Typography sx={{mt: 2}}>We start by understanding your location, available services, existing
                            infrastructure, and connectivity requirements. We compare options against those needs and
                            help plan a network that makes effective use of the selected service.</Typography>
                    </Grid>
                </Grid>
                <Divider/>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>Related services</Typography>
                    <Grid container spacing={3}>
                        <Grid size={{xs: 12, md: 6}}><IconPaper icon={WifiIcon} title="Wi-Fi Solutions"
                                                                content="Build a dependable wireless network with Wi-Fi design, coverage analysis, troubleshooting, optimization, and ongoing management."
                                                                linkURL="/services/wifi-solutions"
                                                                linkText="Explore Wi-Fi Solutions"/></Grid>
                        <Grid size={{xs: 12, md: 6}}><IconPaper icon={ArchitectureIcon} title="Technical Consulting"
                                                                content="Move technical projects forward with technology assessments, solution selection, infrastructure planning, and project coordination."
                                                                linkURL="/services/technical-consulting"
                                                                linkText="Explore Technical Consulting"/></Grid>
                    </Grid>
                </Box>
                <Paper elevation={1} sx={{p: {xs: 3, md: 5}, textAlign: "center"}}>
                    <Typography variant="h2" className="sectionHeader">Let&apos;s discuss your project</Typography>
                    <Typography sx={{my: 2}}>Whether you are planning something new or looking to improve an existing
                        system, tell us what you want to accomplish. We can help you evaluate the next
                        steps.</Typography>
                    <Stack direction={{xs: "column", sm: "row"}} spacing={2} sx={{justifyContent: "center"}}>
                        <Button component={Link} href="/contact" variant="contained">Contact us</Button>
                        <Button component={Link} href="/services" variant="outlined">Explore all services</Button>
                    </Stack>
                </Paper>
            </Stack>
        </Container>
    );
};

export default Page;
