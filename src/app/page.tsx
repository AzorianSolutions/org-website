"use client";
import * as React from "react";
import Image from "next/image";
import {
    Box, Container, Stack, Grid, Typography, Divider,
    List, ListItem, ListItemIcon, ListItemText
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SolutionsIntro from './home/SolutionsIntro';
import IntroPhoto1 from '@/assets/img/home-page-img1.jpg';

const Page = () => {
    return (
        <>
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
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
                    <Grid container spacing={2}>
                        <Grid size={{sm: 12, md: 6}}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'block',
                                    width: '100%',
                                    maxWidth: '568px',
                                    aspectRatio: '568 / 424',
                                    lineHeight: 0,
                                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))',
                                    maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                }}
                            >
                                <Image
                                    src={IntroPhoto1}
                                    alt="Home Page Intro Photo"
                                    width={568}
                                    height={424}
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
                        <Grid size={{sm: 12, md: 6}}>
                            <p>Azorian Solutions provides consulting services with expertise in a broad range of
                                technical
                                categories related to both consumer and commercial grade solutions.</p>
                            <p>Here are some more common high-level categories of solutions that we provide consultation
                                for:</p>
                            <List>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText primary="Mesh Wi-Fi system design &amp; troubleshooting."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText primary="Internet connectivity via wired and wireless solutions."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText primary="Surveillance system design &amp; configuration."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText primary="Smart home &amp; premises automation solutions."/>
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <AddIcon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Technical project planning &amp; coordination."/>
                                </ListItem>
                            </List>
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
