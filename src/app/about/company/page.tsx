"use client";
import * as React from "react";
import Image from "next/image";
import {
    Box, Container, Stack, Grid, Typography,
} from '@mui/material';
import MissionPhoto1 from '@/assets/img/about-company-mission-img1.jpg';
import FounderPortrait from '@/assets/img/founder-portrait.png';

const Page = () => {
    return (
        <>
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            About Us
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
                                    aspectRatio: '568 / 400',
                                    lineHeight: 0,
                                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))',
                                    maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                }}
                            >
                                <Image
                                    src={MissionPhoto1}
                                    alt="About Company Page Mission Photo"
                                    width={568}
                                    height={400}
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
                            <Typography variant="h2" className="pageSubHeader">
                                Our Mission
                            </Typography>
                            <p>Our top priority is delivering solutions that meet and ideally exceed the expectations
                                of the client.</p>
                            <p>While perfection is the goal, nothing is perfect which leaves room for a
                                nearly perfect balance of reliability, capability, and cost-effectiveness. While it
                                hasn&apos;t always yielded the best fiscal and health rewards to ourselves, we enjoy
                                customer satisfaction and approval above all else.</p>
                            <p>It is our decades of broad experience and eagerness to please others that has brought us
                                to the very rewarding positions we hold in our lives today. We maintain an insatiable
                                thirst
                                for knowledge and skill which keeps us constantly in-tune with the best and often
                                creative
                                solutions that drive the success of every project.</p>
                            <p>Simply put, if you&apos;re not happy, we&apos;re not happy.</p>
                        </Grid>
                    </Grid>
                    <Grid container spacing={2}>
                        <Grid size={{sm: 12, md: 6}}>
                            <Typography variant="h2" className="pageSubHeader">
                                Our Background
                            </Typography>
                            <p>We have decades of extensive experience across many industries and we&apos;re proud of
                                that.</p>
                            <p>While each of our consultants have their own unique combination of skills and
                                experiences,
                                our founder and president Matt Scott has perhaps the most unique combination of career
                                experience.</p>
                            <p>Matt&apos;s career began
                                in interactive media and web development with projects on prestigious corporate websites
                                and applications for companies such as PepsiCo, Tropicana, Cap&apos;N Crunch,
                                The Quaker Oats Company, Rice-A-Roni, Lionel Trains, Eiteljorg Museum, Hudson Institute,
                                Cummins, and many more.</p>
                            <p>Following Matt&apos;s aggressive start to his career, he moved into a more focused role
                                of software engineering and hosting infrastructure management, building custom business
                                applications in sectors such as banking, telehealth, laboratory automation, digital
                                signage, and education while simultaneously managing company compute assets for
                                supporting corporate and client operations.</p>
                            <p>After a long and aggressive push through many years of software and systems solutions,
                                Matt decided it was time for a change of pace where he transitioned into the wireless
                                construction
                                industry to work from the ground up in telecommunications tower work, performing
                                cellular radio network equipment installation and troubleshooting on communications
                                towers.</p>
                            <p>After gaining useful knowledge in the wireless construction industry, that experience
                                provided
                                a conduit into the wireless Internet service provider (WISP) industry where Matt spent
                                nearly
                                a decade learning the industry from the ground up, gaining experience in RF propagation
                                mapping, telecom site
                                selection, contract negotiation, tower construction, fiber
                                construction, network engineering,
                                and wireless communications network design and troubleshooting.</p>
                            <p>Today, Matt spends much of his time working for a private equity lending bank, but still
                                applies his vast skills and knowledge to many of the projects that come along.</p>
                        </Grid>
                        <Grid size={{sm: 12, md: 6}}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'block',
                                    width: '100%',
                                    maxWidth: '568px',
                                    aspectRatio: '1086 / 1448',
                                    lineHeight: 0,
                                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))',
                                    maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                                }}
                            >
                                <Image
                                    src={FounderPortrait}
                                    alt="Founder Self Portrait"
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
                </Stack>
            </Container>
        </>
    );
};

export default Page;
