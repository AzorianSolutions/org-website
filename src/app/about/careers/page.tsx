import * as React from "react";
import Image from "next/image";
import {
    Box, Container, Stack, Grid, Typography
} from '@mui/material';
import CareersPhoto1 from '@/assets/img/about-careers-img1.jpg';

const Page = () => {
    return (
        <>
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Careers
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
                                    src={CareersPhoto1}
                                    alt="Company Careers Page Photo"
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
                                Working for Us
                            </Typography>
                            <p>We&apos;re sorry to say that at this time we are not currently seeking any new hires.</p>
                            <Typography variant="h2" className="pageSubHeader">
                                Working with Us
                            </Typography>
                            <p>We are however always happy to entertain the possibility of adding an outside consultant
                            to our pool of talent to be called upon as needed.</p>
                        </Grid>
                    </Grid>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
