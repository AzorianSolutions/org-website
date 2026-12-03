"use client";
import * as React from 'react';
import {Box, Grid, Tab, Tabs, Typography} from "@mui/material";
import useMediaQuery from '@mui/material/useMediaQuery';
import {useTheme} from "@/components/theme";
import IconPaper from "@/components/IconPaper";
import WifiIcon from "@mui/icons-material/Wifi";
import TroubleshootIcon from "@mui/icons-material/Troubleshoot";
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import LanIcon from '@mui/icons-material/Lan';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideoSettingsIcon from '@mui/icons-material/VideoSettings';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import HouseIcon from '@mui/icons-material/House';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import SensorWindowIcon from '@mui/icons-material/SensorWindow';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function LMTabPanel(props: TabPanelProps) {
    const {children, value, index, ...other} = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{p: 3}}>{children}</Box>}
        </div>
    );
}

function tabProps(index: number) {
    return {
        id: `lm-tab-${index}`,
        'aria-controls': `lm-tabpanel-${index}`,
    };
}

const SolutionsIntro = () => {
    const [value, setValue] = React.useState(0);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <>
            <Grid container spacing={2}>
                <Grid size={12}>
                    <Typography variant="h2" className="sectionHeader">
                        Learn more about our solutions
                    </Typography>
                </Grid>
                <Grid size={12}>
                    <Tabs
                        centered={!isMobile}
                        orientation={isMobile ? 'vertical' : 'horizontal'}
                        variant={isMobile ? 'fullWidth' : 'standard'}
                        sx={{width: '100%'}}
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                    >
                        <Tab label="Wi-Fi Solutions" {...tabProps(0)} />
                        <Tab label="Internet Connectivity" {...tabProps(1)} />
                        <Tab label="Surveillance Systems" {...tabProps(2)} />
                        <Tab label="Automation Solutions" {...tabProps(3)} />
                    </Tabs>
                </Grid>
                <Grid size={12}>
                    <LMTabPanel value={value} index={0}>
                        <Grid container spacing={4}>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={WifiIcon}
                                           title="Mesh Wi-Fi Design"
                                           content="We design, deploy, and configure Wi-Fi systems to ensure your devices have dependable connectivity."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={TroubleshootIcon}
                                           title="Wi-Fi Troubleshooting"
                                           content="We can analyze Wi-Fi design and troubleshoot existing performance issues caused by weak signals and RF interference."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={ManageAccountsIcon}
                                           title="Wi-Fi System Management"
                                           content="Wi-Fi isn't always a set and forget technology. We can help manage complex deployments to ensure maximum performance."/>
                            </Grid>
                        </Grid>
                    </LMTabPanel>
                    <LMTabPanel value={value} index={1}>
                        <Grid container spacing={4}>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={ConnectWithoutContactIcon}
                                           title="Internet Service Provider Selection"
                                           content="We can assist with the selection process of carriers to provide Internet services to your premises, even when rural and remote."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={TroubleshootIcon}
                                           title="Connectivity Troubleshooting"
                                           content="Not all connections are equal. We can assist with troubleshooting performance issues and causes for local and wide-area connections."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={LanIcon}
                                           title="Network Design &amp; Engineering"
                                           content="We can assist with the design and implementation of your networks using both wired and wireless solutions."/>
                            </Grid>
                        </Grid>
                    </LMTabPanel>
                    <LMTabPanel value={value} index={2}>
                        <Grid container spacing={4}>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={VideocamIcon}
                                           title="Surveillance System Design"
                                           content="We can convert your premises surveillance goals into actionable &amp; cost-effective plans that maximize your return with little to no waste."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={VideoSettingsIcon}
                                           title="Surveillance System Configuration"
                                           content="Modern digital surveillance systems are complicated and often require specific expertise to properly deploy &amp; configure for optimal operation."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={VideoCameraFrontIcon}
                                           title="Surveillance System Intelligence"
                                           content="We can assist with more complex surveillance systems that utilize artificial intelligence for object recognition and event signaling to external systems."/>
                            </Grid>
                        </Grid>
                    </LMTabPanel>
                    <LMTabPanel value={value} index={3}>
                        <Grid container spacing={4}>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={HouseIcon}
                                           title="Smart Home Design"
                                           content="We can assist with simple and complex solutions for centralized control and monitoring of lights, outlets, HVAC, and related components of your home."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={HomeWorkIcon}
                                           title="Building Automation"
                                           content="Need assistance with achieving your commercial building automation goals for advanced lighting and environmental control? We've got you covered."/>
                            </Grid>
                            <Grid size={{sm: 12, md: 4}}>
                                <IconPaper icon={SensorWindowIcon}
                                           title="Security Systems"
                                           content="Want to implement your own security systems without using a third-party monitoring company? We can assist with system design and configuration."/>
                            </Grid>
                        </Grid>
                    </LMTabPanel>
                </Grid>
            </Grid>
        </>
    )
};

export default SolutionsIntro;