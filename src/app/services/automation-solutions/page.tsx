"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Paper, Stack, Typography} from "@mui/material";
import IconPaper from "@/components/IconPaper";
import WifiIcon from "@mui/icons-material/Wifi";
import VideocamIcon from "@mui/icons-material/Videocam";
import IntroImage from "@/assets/img/automation-solutions-intro.webp";
import ApproachImage from "@/assets/img/automation-solutions-approach.webp";

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Automation
                    Solutions</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="h2" className="sectionHeader">Technology that works together, so you do not
                            have to manage it separately.</Typography>
                        <Typography sx={{my: 2}}>We help residential and commercial clients plan connected systems that
                            simplify control, monitoring, and everyday routines. From individual automations to
                            centralized management, we focus on practical improvements that fit the way your space is
                            used.</Typography>
                        <Button component={Link} href="/contact" variant="contained">Discuss your needs</Button>
                    </Grid>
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
                                src={IntroImage}
                                alt="Automation Solutions Intro Photo"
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
                    <Typography sx={{mt: 2}}>Connected devices do not automatically form a cohesive system.
                        Compatibility, network reliability, control interfaces, and behavior during outages all matter.
                        We help evaluate these considerations so that automation remains useful rather than becoming
                        another source of complexity.</Typography>
                </Box>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>How we can help</Typography>
                    <Grid container spacing={3} sx={{justifyContent: "center"}}>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Smart Home Automation</Typography><Typography>Plan
                            connected lighting, outlets, climate controls, and sensors around everyday routines and
                            practical needs.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Centralized Control &
                            Monitoring</Typography><Typography>Evaluate unified dashboards and control interfaces that
                            reduce the need to switch between separate applications.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Sensor-Based
                            Automation</Typography><Typography>Develop rules and event-driven workflows using occupancy,
                            contact, environmental, and other supported sensors.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Commercial Building
                            Automation</Typography><Typography>Evaluate lighting and environmental control strategies
                            suited to commercial spaces, occupants, and operating schedules.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Integrated Security
                            Systems</Typography><Typography>Plan self-managed security and monitoring capabilities,
                            including alerts and integration with compatible surveillance systems. These are not a
                            substitute for required life-safety systems.</Typography></Paper></Grid>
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
                                aspectRatio: '1500 / 835',
                                lineHeight: 0,
                                borderRadius: 2,
                                overflow: "hidden",
                                boxShadow: 8
                            }}
                        >
                            <Image
                                src={ApproachImage}
                                alt="Automation Solutions Approach Photo"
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
                        <Typography sx={{mt: 2}}>We begin with the outcomes you want rather than a list of devices. We
                            assess compatibility, infrastructure, control preferences, and fallback behavior, then help
                            plan and configure a solution that can evolve with your needs.</Typography>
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
                        <Grid size={{xs: 12, md: 6}}><IconPaper icon={VideocamIcon} title="Surveillance Systems"
                                                                content="Gain meaningful visibility into your property with surveillance planning, camera and recorder configuration, video analytics, and system integration."
                                                                linkURL="/services/surveillance-systems"
                                                                linkText="Explore Surveillance Systems"/></Grid>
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
