"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Paper, Stack, Typography} from "@mui/material";
import IconPaper from "@/components/IconPaper";
import WifiIcon from "@mui/icons-material/Wifi";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import IntroImage from "@/assets/img/surveillance-systems-intro.webp";
import ApproachImage from "@/assets/img/surveillance-systems-approach.webp";

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Surveillance
                    Systems</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="h2" className="sectionHeader">See what matters, when it
                            matters.</Typography>
                        <Typography sx={{my: 2}}>We help design and configure video surveillance systems that provide
                            useful visibility into your property or business. Our approach considers coverage, recording
                            quality, reliability, and the ability to retrieve meaningful information when you need
                            it.</Typography>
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
                                alt="Surveillance Systems Intro Photo"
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
                    <Typography sx={{mt: 2}}>A camera system is only as useful as the information it captures. Camera
                        placement, lighting, viewing angles, storage, and network capacity all influence the results.
                        Modern video analytics can also help distinguish relevant events from routine activity, subject
                        to equipment capabilities and environmental conditions.</Typography>
                </Box>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>How we can help</Typography>
                    <Grid container spacing={3} sx={{justifyContent: "center"}}>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Surveillance Planning &
                            Design</Typography><Typography>Translate coverage objectives into camera locations,
                            equipment requirements, and an infrastructure plan that avoids unnecessary
                            duplication.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Camera Selection &
                            Placement</Typography><Typography>Evaluate field of view, resolution, lighting, and
                            environmental requirements for each intended observation area.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Recording &
                            Storage</Typography><Typography>Plan recorder configuration, retention periods, recording
                            schedules, and storage capacity around your needs.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Configuration & Remote
                            Access</Typography><Typography>Help configure cameras, recorders, network access, and
                            appropriate access controls for dependable operation.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Video Intelligence &
                            Integration</Typography><Typography>Evaluate object detection, event notifications, and
                            integrations with automation or other systems where supported.</Typography></Paper></Grid>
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
                                aspectRatio: '1500 / 792',
                                lineHeight: 0,
                                borderRadius: 2,
                                overflow: "hidden",
                                boxShadow: 8
                            }}
                        >
                            <Image
                                src={ApproachImage}
                                alt="Surveillance Systems Approach Photo"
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
                        <Typography sx={{mt: 2}}>We identify what you need to observe and why, assess the property and
                            existing infrastructure, and compare equipment and recording options. We help configure and
                            evaluate the resulting system against those objectives, including privacy and access
                            considerations.</Typography>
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
                        <Grid size={{xs: 12, md: 6}}><IconPaper icon={HomeWorkIcon} title="Automation Solutions"
                                                                content="Bring connected technologies together with smart home automation, commercial building controls, centralized monitoring, and integrated security."
                                                                linkURL="/services/automation-solutions"
                                                                linkText="Explore Automation Solutions"/></Grid>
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
