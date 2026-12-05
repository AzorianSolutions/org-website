import * as React from 'react';
import {Container, Box, Stack, Grid, AppBar, Typography, Link} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';

function ResponsiveAppBar() {
    return (
        <AppBar color="secondary" position="relative" elevation={0}
                sx={{paddingX: 1, paddingY: 1, boxShadow: 'rgba(185,185,185,1) 0 0 2px 0'}}>
            <Container
                sx={{paddingX: 1, paddingY: 4, display: 'flex', justifyContent: 'space-between'}}>
                <Box
                    sx={{
                        display: 'grid',
                        width: '100%',
                        gridTemplateColumns: {
                            xs: '1fr',
                            md: '3fr 3fr 3fr 3fr',
                        },
                        columnGap: {xs: 0, md: 2},
                        rowGap: {xs: 5, md: 2},
                    }}
                >
                    {/* Logo / Social */}
                    <Grid size={{xs: 12, md: 3}}>
                        <Stack spacing={2}>
                            <Link title="Facebook" target="_blank" href="https://facebook.com/AzorianSolutions">
                                <Typography noWrap variant="body1" className="socialText">
                                    <FacebookIcon sx={{mr: 0.5}}/>
                                    Facebook
                                </Typography>
                            </Link>

                            <Link title="LinkedIn" target="_blank" href="https://linkedin.com/AzorianSolutions">
                                <Typography noWrap variant="body1" className="socialText">
                                    <LinkedInIcon sx={{mr: 0.5}}/>
                                    LinkedIn
                                </Typography>
                            </Link>

                            <Link title="Github" target="_blank" href="https://github.com/AzorianSolutions">
                                <Typography noWrap variant="body1" className="socialText">
                                    <GitHubIcon sx={{mr: 0.5}}/>
                                    Github
                                </Typography>
                            </Link>

                            <Typography variant="body1" className="copyrightText">
                                Copyright &copy; 2026
                            </Typography>
                        </Stack>
                    </Grid>

                    {/* About */}
                    <Grid size={{xs: 12, md: 2}}>
                        <Stack spacing={1.75}>
                            <Typography variant="body1" className="socialText">About</Typography>
                            <Link href="/about/company" title={'About Company'}>Company</Link>
                            <Link href="/about/careers" title={'Careers'}>Careers</Link>
                            <Link href="/contact" title={'Contact Us'}>Contact Us</Link>
                        </Stack>
                    </Grid>

                    {/* Services */}
                    <Grid size={{xs: 12, md: 3}}>
                        <Stack spacing={1.75}>
                            <Typography variant="body1" className="socialText">Services</Typography>
                            <Link href="/services/wifi-solutions" title={'Wi-Fi Solutions'}>Wi-Fi Solutions</Link>
                            <Link href="/services/internet-connectivity" title={'Internet Connectivity'}>Internet Connectivity</Link>
                            <Link href="/services/surveillance-systems" title={'Surveillance Systems'}>Surveillance Systems</Link>
                            <Link href="/services/automation-solutions" title={'Automation Solutions'}>Automation Solutions</Link>
                            <Link href="/services/technical-consulting" title={'Technical Consulting'}>Technical Consulting</Link>
                        </Stack>
                    </Grid>

                    {/* Legal */}
                    <Grid size={{xs: 12, md: 2}}>
                        <Stack spacing={1.75}>
                            <Typography variant="body1" className="socialText">Legal</Typography>
                            <Link href="/legal/privacy-policy" title={'Privacy Policy'}>Privacy Policy</Link>
                            <Link href="/legal/cookie-policy" title={'Cookie Policy'}>Cookie Policy</Link>
                        </Stack>
                    </Grid>
                </Box>
            </Container>
        </AppBar>
    );
}

export default ResponsiveAppBar;
