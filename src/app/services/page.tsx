"use client";
import * as React from "react";
import Link from "next/link";
import {
    Box, Button, Container, Stack, Typography
} from '@mui/material';
import IconPaper from "@/components/IconPaper";
import WifiIcon from "@mui/icons-material/Wifi";
import LanIcon from '@mui/icons-material/Lan';
import VideocamIcon from '@mui/icons-material/Videocam';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import ArchitectureIcon from '@mui/icons-material/Architecture';

const Page = () => {
    return (
        <>
            <Container sx={{pt: {xs: 4, md: 7}}}>
                <Stack spacing={{xs: 4, md: 7}}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Services
                        </Typography>
                    </Box>
                    <Box sx={{mx: "auto", textAlign: "center"}}>
                        <Typography variant="h2" className="sectionHeader">Practical solutions for complex technology challenges</Typography>
                        <Typography sx={{mt: 2}}>Azorian Solutions provides technical consulting for residential and commercial environments. We help you evaluate options, solve existing problems, and plan technology investments that balance reliability, capability, and cost-effectiveness.</Typography>
                    </Box>
                    <Box
                        sx={{
                            display: 'grid',
                            width: '100%',
                            gridTemplateColumns: {
                                xs: 'minmax(0, 1fr)',
                                md: 'repeat(6, minmax(0, 1fr))'
                            },
                            gap: 4
                        }}
                    >
                        <Box sx={{gridColumn: {xs: '1 / -1', md: 'span 2'}}}>
                            <IconPaper
                                icon={WifiIcon}
                                title="Wi-Fi Solutions"
                                content="Build a dependable wireless network with Wi-Fi design, coverage analysis, troubleshooting, optimization, and ongoing management."
                                linkURL="/services/wifi-solutions"
                                linkText="Explore Wi-Fi Solutions"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: 'span 2'}}}>
                            <IconPaper
                                icon={LanIcon}
                                title="Internet Connectivity"
                                content="Find the right internet service and make the most of it with wired and wireless network design, rural connectivity planning, and troubleshooting."
                                linkURL="/services/internet-connectivity"
                                linkText="Explore Internet Connectivity"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: 'span 2'}}}>
                            <IconPaper
                                icon={VideocamIcon}
                                title="Surveillance Systems"
                                content="Gain meaningful visibility into your property with surveillance planning, camera and recorder configuration, video analytics, and system integration."
                                linkURL="/services/surveillance-systems"
                                linkText="Explore Surveillance Systems"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: '2 / span 2'}}}>
                            <IconPaper
                                icon={HomeWorkIcon}
                                title="Automation Solutions"
                                content="Bring connected technologies together with smart home automation, commercial building controls, centralized monitoring, and integrated security."
                                linkURL="/services/automation-solutions"
                                linkText="Explore Automation Solutions"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: '4 / span 2'}}}>
                            <IconPaper
                                icon={ArchitectureIcon}
                                title="Technical Consulting"
                                content="Move technical projects forward with technology assessments, solution selection, infrastructure planning, and project coordination."
                                linkURL="/services/technical-consulting"
                                linkText="Explore Technical Consulting"
                            />
                        </Box>
                    </Box>
                    <Box sx={{textAlign: "center", pb: 4}}>
                        <Typography variant="h2" className="sectionHeader">Not sure where to start?</Typography>
                        <Typography sx={{my: 2}}>Your needs may span several service areas. Tell us what you want to accomplish, and we can help identify a practical way forward.</Typography>
                        <Button component={Link} href="/contact" variant="contained">Discuss your project</Button>
                    </Box>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
