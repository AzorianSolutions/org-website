"use client";
import * as React from "react";
import {
    Box, Container, Stack, Typography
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
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Services
                        </Typography>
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
                                content="Interested in Wi-Fi solutions such as system design, troubleshooting, and management?"
                                linkURL="/services/wifi-solutions"
                                linkText="More Information"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: 'span 2'}}}>
                            <IconPaper
                                icon={LanIcon}
                                title="Internet Connectivity"
                                content="Interested in Internet connectivity and network design, troubleshooting, and management?"
                                linkURL="/services/internet-connectivity"
                                linkText="More Information"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: 'span 2'}}}>
                            <IconPaper
                                icon={VideocamIcon}
                                title="Surveillance Systems"
                                content="Interested in surveillance system design, configuration, and management?"
                                linkURL="/services/surveillance-systems"
                                linkText="More Information"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: '2 / span 2'}}}>
                            <IconPaper
                                icon={HomeWorkIcon}
                                title="Automation Solutions"
                                content="Interested in smart home, building automation, or security system services?"
                                linkURL="/services/automation-solutions"
                                linkText="More Information"
                            />
                        </Box>

                        <Box sx={{gridColumn: {xs: '1 / -1', md: '4 / span 2'}}}>
                            <IconPaper
                                icon={ArchitectureIcon}
                                title="Project Planning"
                                content="Have a technical project that you need planned and/or coordinated?"
                                linkURL="/services/project-planning"
                                linkText="More Information"
                            />
                        </Box>
                    </Box>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
