"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Box, Button, Container, Stack, Grid, Typography, Divider,
    List, ListItem, ListItemIcon, ListItemText
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SolutionsIntro from './home/SolutionsIntro';
import IntroPhoto1 from '@/assets/img/home-intro.webp';

const Page = () => {
    return (
        <>
            <Container sx={{pt: {xs: 4, md: 7}}}>
                <Stack spacing={{xs: 4, md: 7}}>
                    <Box sx={{display: 'flex', justifyContent: 'center', width: '100%'}}>
                        <Typography
                            variant="h1"
                            className="pageHeader"
                            sx={{
                                display: 'flex',
                                flexDirection: {xs: 'column', md: 'row'},
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center',
                                columnGap: {xs: 0, md: 2},
                                rowGap: {xs: 2, md: 0},
                                width: '100%'
                            }}
                        >
                            <Box component="span" sx={{fontWeight: 'normal'}}>
                                You&apos;ve got problems.
                            </Box>
                            <Box component="span">
                                We&apos;ve got solutions.
                            </Box>
                        </Typography>
                    </Box>
                    <Stack direction={{xs:"column",sm:"row"}} spacing={2} sx={{justifyContent:"center"}}>
                        <Button component={Link} href="/services" variant="contained">Explore our services</Button>
                        <Button component={Link} href="/contact" variant="outlined">Discuss your project</Button>
                    </Stack>
                    <Grid container spacing={2}>
                        <Grid size={{xs: 12, md: 12}} sx={{display: 'flex', justifyContent: 'center'}}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'block',
                                    width: '100%',
                                    aspectRatio: '1500 / 790',
                                    lineHeight: 0,
                                    borderRadius: 2,
                                    overflow: "hidden",
                                    boxShadow: 8
                                }}
                            >
                                <Image
                                    src={IntroPhoto1}
                                    alt="Residential and commercial technology infrastructure"
                                    sizes="(max-width: 1200px) 100vw, 1152px"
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
                        <Grid size={{xs: 12, md: 12}}>
                            <p>Azorian Solutions provides technical consulting services for residential and commercial
                                environments. We help clients navigate complex technology, identify practical solutions,
                                and develop systems that address their needs, objectives, and budgets.</p>
                            <p>Our expertise spans several areas of technology, allowing us to approach challenges from
                                both an individual system and a broader infrastructure perspective. Whether you&apos;re
                                troubleshooting an existing problem, planning a new deployment, or looking to improve
                                the capabilities of your existing systems, we&apos;re here to help you make informed
                                decisions and achieve meaningful results.</p>
                            <p>Our primary areas of expertise include:</p>
                            <List>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Wi-Fi Solutions – Wireless network design, deployment, troubleshooting, and ongoing system management."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Internet Connectivity – Internet service provider selection, wired and wireless connectivity, and network design and engineering."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Surveillance Systems – Video surveillance planning, system configuration, and advanced video intelligence."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Automation Solutions – Smart home technology, commercial building automation, and security system design."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Technical project planning &amp; coordination."/>
                                </ListItem>
                            </List>
                            <p>In addition to these core areas, we offer technical project planning and coordination to
                                help bring more complex technology initiatives together.</p>
                        </Grid>
                    </Grid>
                    <Divider/>
                    <SolutionsIntro/>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
