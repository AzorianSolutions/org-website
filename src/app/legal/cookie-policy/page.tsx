import * as React from "react";
import {
    Box, Container, Stack, Typography, Link
} from '@mui/material';

const Page = () => {
    return (
        <>
            <Container sx={{pt: {xs: 4, md: 7}}}>
                <Stack spacing={{xs: 4, md: 7}}>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant="h1" className="pageHeader">
                            Cookie Policy
                        </Typography>
                    </Box>

                    <Stack spacing={3}>
                        <Typography variant="body1">
                            <p>Last Updated On 03-Dec-2026</p>
                            <p>Effective Date 03-Dec-2026</p>
                        </Typography>

                        <Typography variant="body1">
                            This Cookie Policy describes the policies of
                            <br/><br/>
                            Azorian Solutions<br/>
                            1434 Hornettown Rd,<br/>
                            Morgantown, Indiana 46160<br/>
                            United States of America<br/>
                            Email: help@azorian.solutions<br/>
                            Phone: +1 (317) 868-1119
                        </Typography>

                        <Typography variant="body1">
                            regarding the use of cookies and similar tracking
                            technologies when you access or use our website
                            (https://azorian.solutions) (the "Service").
                            This policy explains what cookies are, how we use
                            them, the types of cookies that may be placed on
                            your device, and the choices available to you
                            regarding their use.
                        </Typography>

                        <Typography variant="body1">
                            This Cookie Policy should be read together with
                            our <Link href="/legal/privacy-policy"
                                      title="Privacy Policy">Privacy Policy</Link>,
                            which provides additional information about how
                            we collect, use, and protect your personal
                            information.
                        </Typography>

                        <Typography variant="body1">
                            We may modify this Cookie Policy from time to
                            time to reflect changes in our practices,
                            technologies, or applicable legal requirements.
                            Any revised policy will be posted on this page
                            with an updated revision date. We recommend
                            periodically reviewing this page to remain
                            informed about our use of cookies.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            What Are Cookies?
                        </Typography>

                        <Typography variant="body1">
                            Cookies are small text files that are stored
                            on your computer, smartphone, or other device
                            when you visit a website. They allow websites
                            to recognize your browser, remember certain
                            information about your visit, and improve the
                            functionality and performance of the website.
                        </Typography>

                        <Typography variant="body1">
                            Cookies may be temporary (session cookies),
                            which are removed when you close your browser,
                            or persistent cookies, which remain on your
                            device for a specified period or until you
                            manually delete them.
                        </Typography>

                        <Typography variant="body1">
                            Cookies may also be classified according to
                            who places them. First-party cookies are
                            established directly by the website you are
                            visiting, while third-party cookies are
                            established by services provided by other
                            organizations.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            How We Use Cookies
                        </Typography>

                        <Typography variant="body1">
                            Azorian Solutions uses cookies primarily to
                            understand how visitors interact with our
                            website and to evaluate its performance.
                            This information helps us improve our website,
                            understand visitor engagement, and make
                            informed decisions about our content and
                            services.
                        </Typography>

                        <Typography variant="body1">
                            We currently use Google Analytics 4 (GA4),
                            a web analytics service provided by Google LLC.
                            Google Analytics uses first-party cookies and
                            similar technologies to collect information
                            about website usage and generate statistical
                            reports about visitor activity.
                        </Typography>

                        <Typography variant="body1">
                            The information collected may include:
                            <ul>
                                <li>Pages and content viewed on our website.</li>
                                <li>How visitors navigate between pages.</li>
                                <li>The date, time, and duration of visits.</li>
                                <li>Referring websites or sources of traffic.</li>
                                <li>Browser type, operating system, and device information.</li>
                                <li>General geographic information derived from network information.</li>
                                <li>Interactions with website elements and other engagement measurements.</li>
                            </ul>
                        </Typography>

                        <Typography variant="body1">
                            This information is used for statistical and
                            analytical purposes. We use these insights to
                            evaluate website performance, identify areas
                            for improvement, and better understand how
                            visitors use our online services.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Types Of Cookies We Use
                        </Typography>

                        <Typography variant="body1">
                            The following describes the primary categories
                            of cookies associated with our website.
                        </Typography>

                        <Typography variant="h3" className="pageSubHeader">
                            Analytics Cookies
                        </Typography>

                        <Typography variant="body1">
                            Analytics cookies help us understand how
                            visitors interact with our website by
                            collecting information about website traffic,
                            navigation, and usage patterns.
                        </Typography>

                        <Typography variant="body1">
                            We use Google Analytics 4 to provide these
                            analytical capabilities. The service primarily
                            uses first-party cookies stored on your device.
                            These cookies help distinguish visitors and
                            maintain information about browsing sessions.
                        </Typography>

                        <Typography variant="body1">
                            Analytics cookies are not necessary for the
                            basic operation of our website. Where required
                            by applicable law, we will obtain the
                            appropriate consent before using these
                            non-essential cookies.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Cookies Used By Google Analytics
                        </Typography>

                        <Typography variant="body1">
                            Google Analytics 4 may use the following
                            cookies when you visit our website:
                        </Typography>

                        <Typography variant="body1">
                            <strong>_ga</strong><br/>
                            Purpose: Used to distinguish individual
                            visitors and help measure website usage.<br/>
                            Default expiration: Up to 2 years.
                        </Typography>

                        <Typography variant="body1">
                            <strong>_ga_&lt;container-id&gt;</strong><br/>
                            Purpose: Used to maintain session state and
                            preserve information about interactions
                            within a Google Analytics property.<br/>
                            Default expiration: Up to 2 years.
                        </Typography>

                        <Typography variant="body1">
                            Actual cookie lifetimes may vary depending
                            on Google Analytics configuration and
                            limitations imposed by your web browser.
                            The cookies listed above represent the
                            standard Google Analytics 4 cookies and
                            may change as the service or its
                            configuration evolves.
                        </Typography>

                        <Typography variant="body1">
                            For additional information about Google
                            Analytics cookies, please refer to Google's
                            documentation:
                            <br/><br/>
                            <Link
                                href="https://support.google.com/analytics/answer/11397207"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Google Analytics Cookie Documentation"
                            >
                                Google Analytics Cookie Usage
                            </Link>
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Third-Party Services
                        </Typography>

                        <Typography variant="body1">
                            We use Google Analytics, a third-party service
                            operated by Google LLC, to help us analyze
                            website traffic and visitor engagement.
                            Information collected through Google Analytics
                            may be transmitted to and processed by Google
                            in accordance with its applicable privacy
                            policies and terms.
                        </Typography>

                        <Typography variant="body1">
                            Google may process information collected
                            through its services in accordance with its
                            own policies. We encourage you to review
                            Google's privacy documentation to understand
                            how Google collects and uses information:
                            <br/><br/>
                            <Link
                                href="https://policies.google.com/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Google Privacy Policy"
                            >
                                Google Privacy Policy
                            </Link>
                        </Typography>

                        <Typography variant="body1">
                            Our use of Google Analytics is intended for
                            website measurement and performance analysis.
                            We do not currently use this Cookie Policy
                            to describe advertising or marketing tracking
                            technologies that are not implemented on
                            our website.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Managing Cookies
                        </Typography>

                        <Typography variant="body1">
                            You have the ability to control how cookies
                            are stored and used on your device. Most
                            modern web browsers allow you to view,
                            manage, block, or delete cookies through
                            their privacy and security settings.
                        </Typography>

                        <Typography variant="body1">
                            Depending on your browser, you may be able
                            to:
                            <ul>
                                <li>Block all cookies or only third-party cookies.</li>
                                <li>Delete cookies that have already been stored.</li>
                                <li>Configure your browser to notify you when cookies are being placed.</li>
                                <li>Automatically clear cookies when you close your browser.</li>
                            </ul>
                        </Typography>

                        <Typography variant="body1">
                            Please be aware that disabling certain
                            cookies may affect website functionality
                            or prevent some features from operating
                            as intended.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Opting Out Of Google Analytics
                        </Typography>

                        <Typography variant="body1">
                            If you do not want your website activity
                            to be used by Google Analytics, Google
                            provides an optional browser add-on that
                            allows visitors to opt out of Google
                            Analytics measurement.
                        </Typography>

                        <Typography variant="body1">
                            You can obtain the add-on using the
                            following link:
                            <br/><br/>
                            <Link
                                href="https://tools.google.com/dlpage/gaoptout"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Google Analytics Opt-Out Browser Add-On"
                            >
                                Google Analytics Opt-Out Browser Add-On
                            </Link>
                        </Typography>

                        <Typography variant="body1">
                            Installing this add-on instructs supported
                            Google Analytics JavaScript implementations
                            not to share your website activity with
                            Google Analytics. This opt-out applies
                            specifically to Google Analytics and does
                            not prevent other analytics or tracking
                            technologies from collecting information.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Your Privacy Rights
                        </Typography>

                        <Typography variant="body1">
                            Depending on applicable privacy laws, you
                            may have certain rights regarding the
                            collection and processing of your personal
                            information, including information collected
                            through cookies and similar technologies.
                        </Typography>

                        <Typography variant="body1">
                            These rights may include the ability to
                            access, correct, delete, or obtain a copy
                            of your personal information, as well as
                            the ability to object to or restrict certain
                            processing activities where applicable.
                        </Typography>

                        <Typography variant="body1">
                            For additional information regarding your
                            privacy rights and how to submit a request,
                            please refer to our
                            {' '}
                            <Link
                                href="/legal/privacy-policy"
                                title="Privacy Policy"
                            >
                                Privacy Policy
                            </Link>
                            {' '}or contact us using the information
                            provided below.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Security
                        </Typography>

                        <Typography variant="body1">
                            We take reasonable measures to protect
                            information collected through our website
                            against unauthorized access, disclosure,
                            alteration, or destruction. However, no
                            method of electronic transmission or
                            storage is completely secure, and we
                            cannot guarantee absolute security.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Changes To This Cookie Policy
                        </Typography>

                        <Typography variant="body1">
                            We may update this Cookie Policy periodically
                            to reflect changes in our use of cookies,
                            third-party services, website functionality,
                            or applicable legal requirements.
                        </Typography>

                        <Typography variant="body1">
                            Any updates will be published on this page
                            with a revised Last Updated date. Your
                            continued use of our website following
                            publication of an updated policy will be
                            subject to the revised policy, to the extent
                            permitted by applicable law.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Contact Us
                        </Typography>

                        <Typography variant="body1">
                            If you have any questions, concerns, or
                            requests regarding our use of cookies or
                            this Cookie Policy, you may contact us at:
                            <br/><br/>
                            Azorian Solutions<br/>
                            1434 Hornettown Rd,<br/>
                            Morgantown, Indiana 46160<br/>
                            United States of America<br/>
                            Email: help@azorian.solutions<br/>
                            Phone: +1 (317) 868-1119
                        </Typography>
                    </Stack>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
