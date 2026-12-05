"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Paper, Stack, Typography} from "@mui/material";
import IconPaper from "@/components/IconPaper";
import LanIcon from "@mui/icons-material/Lan";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import IntroImage from '@/assets/img/wifi-solutions-intro.webp';
import ApproachImage from '@/assets/img/wifi-solutions-approach.webp';


const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Wi-Fi Solutions</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="h2" className="sectionHeader">Dependable wireless connectivity, designed
                            around your environment.</Typography>
                        <Typography sx={{my: 2}}>A reliable Wi-Fi network should support the way you live or work,
                            rather than dictate where you can use your devices. We help residential and commercial
                            clients design, troubleshoot, and manage wireless networks with coverage, capacity, and cost
                            in mind.</Typography>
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
                    <Typography sx={{mt: 2}}>Adding another access point is not always the answer. Building materials,
                        radio interference, channel utilization, device density, and the quality of the underlying
                        network can all influence performance. We consider these factors together to identify
                        improvements that address the actual problem.</Typography>
                </Box>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>How we can help</Typography>
                    <Grid container spacing={3} sx={{justifyContent: "center"}}>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Wireless Network Design &
                            Deployment</Typography><Typography>Plan access point placement, equipment selection, and
                            wired or wireless backhaul around your property and usage requirements.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Coverage & RF
                            Analysis</Typography><Typography>Evaluate signal strength, interference, channel overlap,
                            and coverage gaps to understand where wireless performance is limited.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Troubleshooting &
                            Optimization</Typography><Typography>Investigate dropped connections, slow throughput,
                            roaming problems, and configuration issues before recommending equipment
                            replacement.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Multi-Building
                            Connectivity</Typography><Typography>Evaluate ways to extend connectivity to detached
                            buildings and outdoor areas, including dedicated wireless links and wired backhaul where
                            practical.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Network
                            Management</Typography><Typography>Review configurations and changing capacity requirements
                            to help keep existing wireless deployments dependable.</Typography></Paper></Grid>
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
                                aspectRatio: '1500 / 855',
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
                        <Typography sx={{mt: 2}}>We begin with the layout of your property, the devices you need to
                            support, and the problems you experience. We then evaluate existing infrastructure and
                            wireless conditions, compare practical design options, and help configure and validate the
                            selected solution.</Typography>
                    </Grid>
                </Grid>
                <Divider/>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>Related services</Typography>
                    <Grid container spacing={3}>
                        <Grid size={{xs: 12, md: 6}}><IconPaper icon={LanIcon} title="Internet Connectivity"
                                                                content="Find the right internet service and make the most of it with wired and wireless network design, rural connectivity planning, and troubleshooting."
                                                                linkURL="/services/internet-connectivity"
                                                                linkText="Explore Internet Connectivity"/></Grid>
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
