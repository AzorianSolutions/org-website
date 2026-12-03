import * as React from "react";
import Image from "next/image";
import {
    Box, Container, Stack, Grid, Typography
} from '@mui/material';
import AnnouncementsPhoto1 from "@/assets/img/about-announcements-img1.jpg";

const Page = () => {
    return (
        <>
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Announcements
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
                                    src={AnnouncementsPhoto1}
                                    alt="Company Announcements Page Photo"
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
                            <Stack spacing={4}>
                                <Box>
                                    <Typography variant="h2" className="pageSubHeader">
                                        Product Releases
                                    </Typography>
                                    <p>Stay tuned for product release announcements!</p>
                                </Box>
                                <Box>
                                    <Typography variant="h2" className="pageSubHeader">
                                        New Partners
                                    </Typography>
                                    <p>There are currently no new partnerships to announce.</p>
                                </Box>
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
