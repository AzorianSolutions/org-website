"use client";

import React, {useEffect} from "react";
import {CssBaseline, Container, Stack} from "@mui/material";
import {ThemeProvider} from "@mui/material/styles";
import {Provider} from "react-redux";
import {initCookieYes} from "@cookieyes/nextjs";
import {ga4} from "@cookieyes/scripts";
import {useTheme} from "@/components/theme";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import store from "@/store/store";

export default function Providers({children}: { children: React.ReactNode }) {
    const theme = useTheme();

    useEffect(() => {
        const gaId = process.env.NEXT_PUBLIC_WEB_GA_ID;

        if (process.env.NODE_ENV === "production" && gaId) {
            initCookieYes({
                mode: "cookie-only",
                regulation: "GDPR",
                integrations: [ga4({measurementId: "G-XXXXXXX"})],
            });
        }
    }, []);

    return (
        <Provider store={store}>
            <CssBaseline/>
            <ThemeProvider theme={theme}>
                <Container maxWidth={false} disableGutters>
                    <Stack>
                        <Header/>
                        <Container maxWidth={false} disableGutters sx={{paddingX: 1, mb: '30px'}}>
                            {children}
                        </Container>
                        <Footer/>
                    </Stack>
                </Container>
            </ThemeProvider>
        </Provider>
    );
}
