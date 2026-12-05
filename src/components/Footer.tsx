"use client";

import * as React from 'react';
import dynamic from 'next/dynamic';

const CookieSettingsLink = dynamic(() => import('./consent-manager').then(mod => mod.CookieSettingsLink), {ssr: false});

function CopyrightYear() {
    const [year, setYear] = React.useState<number | null>(null);
    React.useEffect(() => {
        const update = () => setYear(new Date().getFullYear());
        update();
        const timer = window.setInterval(update, 60000);
        return () => window.clearInterval(timer);
    }, []);
    return <>{year ?? null}</>;
}
import {Container, Box, Stack, AppBar, Typography, Link} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';

function ResponsiveAppBar() {
    return (
        <AppBar component="footer" color="secondary" position="relative" elevation={0}
                sx={{py: 3, bgcolor: 'secondary.main', color: 'white', '& a': {color: '#B5C9DB', '&:hover': {color: 'white'}}}}>
            <Container
                sx={{paddingX: 1, paddingY: 4, display: 'flex', justifyContent: 'space-between'}}>
                <Box
                    sx={{
                        display: 'grid',
                        width: '100%',
                        gridTemplateColumns: {
                            xs: '1fr', sm: '1fr 1fr',
                            md: '1.4fr 1fr 1.2fr 1fr',
                        },
                        columnGap: {xs: 0, md: 2},
                        rowGap: {xs: 5, md: 2},
                    }}
                >
                    {/* Logo / Social */}
                    <Box>
                        <Stack spacing={2}>
                            <Box component="img" src="/brand/reversed-horizontal.svg" alt="Azorian Solutions" sx={{width: 240, maxWidth: "100%"}}/>
                            <Typography variant="body2">Residential &amp; commercial technology solutions.</Typography>
                            <Link title="Facebook" target="_blank" rel="noopener noreferrer" href="https://facebook.com/AzorianSolutions">
                                <Typography noWrap variant="body1" className="socialText">
                                    <FacebookIcon sx={{mr: 0.5}}/>
                                    Facebook
                                </Typography>
                            </Link>

                            {/*<Link title="LinkedIn" target="_blank" rel="noopener noreferrer" href="https://linkedin.com/AzorianSolutions">*/}
                            {/*    <Typography noWrap variant="body1" className="socialText">*/}
                            {/*        <LinkedInIcon sx={{mr: 0.5}}/>*/}
                            {/*        LinkedIn*/}
                            {/*    </Typography>*/}
                            {/*</Link>*/}

                            <Link title="Github" target="_blank" rel="noopener noreferrer" href="https://github.com/AzorianSolutions">
                                <Typography noWrap variant="body1" className="socialText">
                                    <GitHubIcon sx={{mr: 0.5}}/>
                                    Github
                                </Typography>
                            </Link>

                            <Typography variant="body1" className="copyrightText">
                                Copyright &copy; <CopyrightYear/> Azorian Solutions
                            </Typography>
                        </Stack>
                    </Box>

                    {/* About */}
                    <Box>
                        <Stack spacing={1.75}>
                            <Typography variant="body1" className="socialText">About</Typography>
                            <Link href="/about/company" title={'About Company'}>Company</Link>
                            <Link href="/about/careers" title={'Careers'}>Careers</Link>
                            <Link href="/contact" title={'Contact Us'}>Contact Us</Link>
                        </Stack>
                    </Box>

                    {/* Services */}
                    <Box>
                        <Stack spacing={1.75}>
                            <Typography variant="body1" className="socialText">Services</Typography>
                            <Link href="/services/wifi-solutions" title={'Wi-Fi Solutions'}>Wi-Fi Solutions</Link>
                            <Link href="/services/internet-connectivity" title={'Internet Connectivity'}>Internet Connectivity</Link>
                            <Link href="/services/surveillance-systems" title={'Surveillance Systems'}>Surveillance Systems</Link>
                            <Link href="/services/automation-solutions" title={'Automation Solutions'}>Automation Solutions</Link>
                            <Link href="/services/technical-consulting" title={'Technical Consulting'}>Technical Consulting</Link>
                        </Stack>
                    </Box>

                    {/* Legal */}
                    <Box>
                        <Stack spacing={1.75}>
                            <Typography variant="body1" className="socialText">Legal</Typography>
                            <Link href="/legal/privacy-policy" title={'Privacy Policy'}>Privacy Policy</Link>
                            <Link href="/legal/cookie-policy" title={'Cookie Policy'}>Cookie Policy</Link>
                            <CookieSettingsLink/>
                        </Stack>
                    </Box>
                </Box>
            </Container>
        </AppBar>
    );
}

export default ResponsiveAppBar;
