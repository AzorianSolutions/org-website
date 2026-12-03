import * as React from "react";
import {
    Box, Container, Stack, Typography
} from '@mui/material';

const Page = () => {
    return (
        <>
            <Container sx={{pt: 5}}>
                <Stack spacing={6}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Cookie Policy
                        </Typography>
                    </Box>
                    <Stack spacing={4}>
                        <Typography variant="body1">
                            Todo
                        </Typography>
                    </Stack>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
