"use client";

import * as React from "react";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
    Box,
    Button,
    Paper,
    Stack,
    Grid,
    Tab,
    Tabs,
    Typography,
    useMediaQuery,
} from "@mui/material";
import {useTheme} from "@mui/material/styles";
import IconPaper from "@/components/IconPaper";

import WifiIcon from "@mui/icons-material/Wifi";
import TroubleshootIcon from "@mui/icons-material/Troubleshoot";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import LanIcon from "@mui/icons-material/Lan";
import ConnectWithoutContactIcon from "@mui/icons-material/ConnectWithoutContact";
import VideocamIcon from "@mui/icons-material/Videocam";
import VideoSettingsIcon from "@mui/icons-material/VideoSettings";
import VideoCameraFrontIcon from "@mui/icons-material/VideoCameraFront";
import HouseIcon from "@mui/icons-material/House";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import SecurityIcon from "@mui/icons-material/Security";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import HandshakeIcon from "@mui/icons-material/Handshake";

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel({children, value, index, ...other}: TabPanelProps) {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`solutions-tabpanel-${index}`}
            aria-labelledby={`solutions-tab-${index}`}
            {...other}
        >
            <Box sx={{p: {xs: 1, sm: 3}}}>{children}</Box>
        </div>
    );
}

function tabProps(index: number) {
    return {
        id: `solutions-tab-${index}`,
        "aria-controls": `solutions-tabpanel-${index}`,
    };
}

interface ServiceCalloutProps {
    title: string;
    description: string;
    href: string;
    linkText: string;
}

function ServiceCallout({title, description, href, linkText}: ServiceCalloutProps) {
    return (
        <Paper variant="outlined" sx={{mt: 4, p: {xs: 3, md: 4}, textAlign: "center", bgcolor: "action.hover"}}>
            <Stack spacing={2} sx={{alignItems: "center"}}>
                <Typography variant="h3" sx={{fontSize: "1.35rem", fontWeight: 600}}>
                    {title}
                </Typography>
                <Typography color="text.secondary">{description}</Typography>
                <Button component={Link} href={href} variant="outlined" endIcon={<ArrowForwardIcon/>}>
                    {linkText}
                </Button>
            </Stack>
        </Paper>
    );
}

const SolutionsIntro = () => {
    const [value, setValue] = React.useState(0);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Grid container spacing={2}>
            <Grid size={12}>
                <Typography variant="h2" className="sectionHeader">
                    Explore our solutions
                </Typography>
                <Typography sx={{mt: 1, textAlign: "center"}}>
                    Our consulting spans several connected areas of technology. Explore
                    the categories below to see how we can help assess your needs, plan
                    an approach, and make your systems work better for you.
                </Typography>
            </Grid>

            <Grid size={12}>
                <Tabs
                    
                    orientation={isMobile ? "vertical" : "horizontal"}
                    variant={isMobile ? "fullWidth" : "scrollable"}
                    scrollButtons="auto"
                    sx={{width: "100%"}}
                    value={value}
                    onChange={handleChange}
                    aria-label="Azorian Solutions service categories"
                >
                    <Tab label="Wi-Fi Solutions" {...tabProps(0)} />
                    <Tab label="Internet Connectivity" {...tabProps(1)} />
                    <Tab label="Surveillance Systems" {...tabProps(2)} />
                    <Tab label="Automation Solutions" {...tabProps(3)} />
                    <Tab label="Technical Consulting" {...tabProps(4)} />
                </Tabs>
            </Grid>

            <Grid size={12}>
                <TabPanel value={value} index={0}>
                    <Grid container spacing={4}>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={WifiIcon}
                                title="Wi-Fi Design & Deployment"
                                content="We design and configure wireless networks around the layout, construction, devices, and usage needs of your property. From a straightforward home network to a multi-access-point deployment, the goal is dependable coverage and consistent performance."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={TroubleshootIcon}
                                title="Wi-Fi Troubleshooting & Optimization"
                                content="Slow speeds, unreliable connections, and dead zones can have several causes. We can evaluate wireless coverage, interference, equipment, and configuration to identify issues and recommend practical improvements."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={ManageAccountsIcon}
                                title="Wi-Fi Network Management"
                                content="Wireless networks may need attention as properties, devices, and demands change. We can help maintain and refine existing deployments, review configurations, and address performance or reliability concerns over time."
                            />
                        </Grid>
                    </Grid>
                    <ServiceCallout
                        title="Get more from your wireless network."
                        description="Explore our approach to wireless network design, coverage, performance, and reliability."
                        href="/services/wifi-solutions"
                        linkText="Explore Wi-Fi Solutions"
                    />
                </TabPanel>

                <TabPanel value={value} index={1}>
                    <Grid container spacing={4}>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={ConnectWithoutContactIcon}
                                title="Internet Provider Selection"
                                content="Choosing an internet provider can be challenging when availability, performance, and pricing vary by location. We can help evaluate available wired and wireless options, including solutions for rural and remote properties."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={TroubleshootIcon}
                                title="Connectivity Troubleshooting"
                                content="Connection problems are not always caused by the internet provider. We can help investigate performance issues across local equipment, cabling, wireless links, and the wider connection to identify where problems may be occurring."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={LanIcon}
                                title="Network Design & Engineering"
                                content="A dependable connection relies on more than the service entering your property. We can help plan and implement the wired and wireless network infrastructure that connects users, devices, and systems throughout your premises."
                            />
                        </Grid>
                    </Grid>
                    <ServiceCallout
                        title="Find a better way to stay connected."
                        description="Explore wired and wireless connectivity solutions for residential, commercial, and rural properties."
                        href="/services/internet-connectivity"
                        linkText="Explore Internet Connectivity"
                    />
                </TabPanel>

                <TabPanel value={value} index={2}>
                    <Grid container spacing={4}>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={VideocamIcon}
                                title="Surveillance Planning & Design"
                                content="We help translate your surveillance goals into a practical system plan. Camera placement, coverage, recording needs, infrastructure, and budget are considered together to help avoid unnecessary equipment and gaps in coverage."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={VideoSettingsIcon}
                                title="System Configuration & Optimization"
                                content="Modern network video systems offer extensive configuration options and can be difficult to deploy well. We can assist with camera and recorder configuration, recording settings, remote access, and system tuning for reliable operation."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={VideoCameraFrontIcon}
                                title="Video Intelligence & Integration"
                                content="Advanced surveillance systems can do more than record video. We can help evaluate and configure capabilities such as object detection, event notifications, and connections to other systems or workflows."
                            />
                        </Grid>
                    </Grid>
                    <ServiceCallout
                        title="Gain greater visibility into your property."
                        description="Explore surveillance planning, recording, video intelligence, and system integration."
                        href="/services/surveillance-systems"
                        linkText="Explore Surveillance Systems"
                    />
                </TabPanel>

                <TabPanel value={value} index={3}>
                    <Grid container spacing={4}>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={HouseIcon}
                                title="Smart Home Automation"
                                content="We help plan and configure systems that bring lighting, outlets, climate controls, sensors, and other connected devices together. Solutions can range from convenient everyday automations to more comprehensive centralized control and monitoring."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={HomeWorkIcon}
                                title="Commercial Building Automation"
                                content="Building automation can improve how commercial spaces manage lighting and environmental controls. We can help assess your objectives and develop solutions suited to the building, its occupants, and the way the space is used."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={SecurityIcon}
                                title="Integrated Security Systems"
                                content="If you want greater control over your own security systems without relying on a third-party monitoring company, we can help with system planning and configuration, including sensors and other connected security components."
                            />
                        </Grid>
                    </Grid>
                    <ServiceCallout
                        title="Make your technology work together."
                        description="Explore integrated automation, centralized control, and connected security solutions."
                        href="/services/automation-solutions"
                        linkText="Explore Automation Solutions"
                    />
                </TabPanel>

                <TabPanel value={value} index={4}>
                    <Grid container spacing={4}>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={ArchitectureIcon}
                                title="Technology Assessment & Planning"
                                content="Before choosing equipment or changing an existing system, it helps to understand the requirements and available options. We can assess your goals, existing infrastructure, and constraints to help establish a practical direction."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={AssignmentIcon}
                                title="Technical Project Planning"
                                content="Larger technology projects often involve multiple systems, dependencies, and decisions. We can help organize requirements, evaluate options, define project scope, and develop a plan that keeps the work aligned with your objectives and budget."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 4}}>
                            <IconPaper
                                icon={HandshakeIcon}
                                title="Project Coordination & Guidance"
                                content="We can provide technical guidance as a project moves forward, helping coordinate technology-related decisions, address issues, and keep the overall solution focused on the intended outcome."
                            />
                        </Grid>
                    </Grid>
                    <ServiceCallout
                        title="Move your technical projects forward."
                        description="Explore technology assessment, infrastructure planning, and project coordination."
                        href="/services/technical-consulting"
                        linkText="Explore Technical Consulting"
                    />
                </TabPanel>
            </Grid>
            <Grid size={12}>
                <Box sx={{textAlign: "center", pb: 3}}>
                    <Button component={Link} href="/services" variant="text" endIcon={<ArrowForwardIcon/>}>
                        View all services
                    </Button>
                </Box>
            </Grid>
        </Grid>
    );
};

export default SolutionsIntro;
