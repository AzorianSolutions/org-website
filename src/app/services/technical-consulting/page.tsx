"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {Box, Button, Container, Divider, Grid, Paper, Stack, Typography} from "@mui/material";
import IconPaper from "@/components/IconPaper";
import LanIcon from "@mui/icons-material/Lan";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import IntroImage from "@/assets/img/technical-consulting-intro.webp";
import ApproachImage from "@/assets/img/technical-consulting-approach.webp";

const Page = () => {
    return (
        <Container sx={{pt: {xs: 4, md: 7}, pb: 6}}>
            <Stack spacing={{xs: 4, md: 7}}>
                <Typography variant="h1" className="pageHeader" sx={{textAlign: "center"}}>Technical
                    Consulting</Typography>
                <Grid container spacing={4} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="h2" className="sectionHeader">Turn complex technical challenges into
                            practical plans.</Typography>
                        <Typography sx={{my: 2}}>You do not need to know exactly which technology you need before
                            contacting us. We help clients clarify requirements, evaluate alternatives, and coordinate
                            technical projects with an emphasis on reliability, capability, and
                            cost-effectiveness.</Typography>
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
                                alt="Technical Consulting Intro Photo"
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
                    <Typography sx={{mt: 2}}>Technology decisions often affect multiple systems, budgets, and people. A
                        well-defined plan can help identify dependencies, avoid unnecessary purchases, and reduce
                        rework. Our broad technical perspective helps connect individual decisions to the larger
                        objectives of a project.</Typography>
                </Box>
                <Box>
                    <Typography variant="h2" className="sectionHeader" sx={{mb: 3}}>How we can help</Typography>
                    <Grid container spacing={3} sx={{justifyContent: "center"}}>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Technology Assessment</Typography><Typography>Review
                            existing systems, requirements, constraints, and pain points to establish a useful starting
                            point.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Infrastructure Planning &
                            Design</Typography><Typography>Develop a practical direction for new or upgraded technical
                            infrastructure, considering compatibility and future
                            requirements.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Technology
                            Selection</Typography><Typography>Compare equipment and solution alternatives against
                            functional requirements, lifecycle costs, and operational needs.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Technical Project
                            Planning</Typography><Typography>Help define scope, priorities, dependencies, and
                            implementation milestones before work begins.</Typography></Paper></Grid>
                        <Grid size={{xs: 12, md: 6}}><Paper variant="outlined" sx={{
                            p: 3,
                            height: "100%",
                            boxSizing: "border-box"
                        }}><Typography variant="h3" sx={{fontSize: "1.25rem", mb: 1}}>Project Coordination &
                            Guidance</Typography><Typography>Provide technical input throughout a project, help
                            coordinate decisions, and address issues as requirements or conditions change.</Typography></Paper></Grid>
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
                                aspectRatio: '1500 / 1000',
                                lineHeight: 0,
                                borderRadius: 2,
                                overflow: "hidden",
                                boxShadow: 8
                            }}
                        >
                            <Image
                                src={ApproachImage}
                                alt="Technical Consulting Approach Photo"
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
                        <Typography sx={{mt: 2}}>We work to understand your objectives, constraints, and existing
                            environment before recommending a direction. We compare alternatives, explain tradeoffs, and
                            help develop an actionable plan that can be coordinated with the people responsible for
                            implementation.</Typography>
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
