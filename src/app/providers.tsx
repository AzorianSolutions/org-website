"use client";

import React from "react";
import {CssBaseline, Container, Stack} from "@mui/material";
import {ThemeProvider} from "@mui/material/styles";
import {Provider} from "react-redux";
import {useTheme} from "@/components/theme";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import store from "@/store/store";

export default function Providers({children}: { children: React.ReactNode }) {
    const theme = useTheme();



    return (
        <Provider store={store}>
            <ThemeProvider theme={theme}>
                <CssBaseline/>
                <a className="skip-link" href="#main-content">Skip to content</a>
                <Container maxWidth={false} disableGutters>
                    <Stack sx={{minHeight: "100vh"}}> 
                        <Header/>
                        <Container component="main" id="main-content" maxWidth={false} disableGutters sx={{flex: 1, pb: {xs: 5, md: 8}}}>
                            {children}
                        </Container>
                        <Footer/>
                    </Stack>
                </Container>
            </ThemeProvider>
        </Provider>
    );
}
