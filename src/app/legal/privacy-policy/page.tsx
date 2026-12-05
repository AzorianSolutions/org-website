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
                            Privacy Policy
                        </Typography>
                    </Box>
                    <Stack spacing={3}>
                        <Typography variant="body1">
                            <p>Last Updated On 01-Dec-2026</p>
                            <p>Effective Date 01-Jan-2026</p>
                        </Typography>
                        <Typography variant="body1">
                            This Privacy Policy describes the policies of<br/><br/>
                            Azorian Solutions<br/>
                            1434 Hornettown Rd,<br/>
                            Morgantown, Indiana 46160<br/>
                            United States of America<br/>
                            Email: help@azorian.solutions<br/>
                            Phone: +1 (317) 868-1119
                        </Typography>
                        <Typography variant="body1">
                            on the collection,
                            use and disclosure of your information that we collect
                            when you use our website ( https://azorian.solutions ).
                            (the “Service”). By accessing or using
                            the Service, you are consenting to the collection, use and
                            disclosure of your information in accordance with this
                            Privacy Policy. If you do not consent to the same,
                            please do not access or use the Service.
                        </Typography>
                        <Typography variant="body1">
                            We may modify this Privacy Policy at any time without
                            any prior notice to you and will post the revised
                            Privacy Policy on the Service. The revised Policy will
                            be effective 180 days from when the
                            revised Policy is posted in the Service and your
                            continued access or use of the Service after such time
                            will constitute your acceptance of the revised Privacy
                            Policy. We therefore recommend that you periodically
                            review this page.
                        </Typography>
                        <Typography variant="h2" className="pageSubHeader">
                            Your Rights
                        </Typography>
                        <Typography variant="body1">
                            Depending on the law that applies, you may have
                            a right to access and rectify or erase your
                            personal data or receive a copy of your personal
                            data, restrict or object to the active
                            processing of your data, ask us to share (port)
                            your personal information to another entity,
                            withdraw any consent you provided to us to
                            process your data, a right to lodge a complaint
                            with a statutory authority and such other rights
                            as may be relevant under applicable laws. To
                            exercise these rights, you can write to us at
                            help@azorian.solutions.
                            We will respond to your
                            request in accordance with applicable law.
                        </Typography>
                        <Typography variant="body1">
                            Do note that if you do not allow us to collect
                            or process the required personal information or
                            withdraw the consent to process the same for the
                            required purposes, you may not be able to access
                            or use the services for which your information
                            was sought.
                        </Typography>
                        <Typography variant="h2" className="pageSubHeader">
                            Cookies Etc.
                        </Typography>
                        <Typography variant="body1">
                            To learn more about how we use these
                            and your choices in relation to these tracking
                            technologies, please refer to our <Link title="Cookie Policy"
                                  href="/legal/cookie-policy">Cookie Policy</Link>.
                        </Typography>
                        <Typography variant="h2" className="pageSubHeader">
                            Security
                        </Typography>
                        <Typography variant="body1">
                            The security of your information is important to
                            us and we will use reasonable security measures
                            to prevent the loss, misuse or unauthorized
                            alteration of your information under our
                            control. However, given the inherent risks, we
                            cannot guarantee absolute security and
                            consequently, we cannot ensure or warrant the
                            security of any information you transmit to us
                            and you do so at your own risk.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Third Party Links & Use Of Your Information:
                        </Typography>
                        <Typography variant="body1">
                            Our Service may contain links to other websites
                            that are not operated by us. This Privacy Policy
                            does not address the privacy policy and other
                            practices of any third parties, including any
                            third party operating any website or service
                            that may be accessible via a link on the
                            Service. We strongly advise you to review the
                            privacy policy of every site you visit. We have
                            no control over and assume no responsibility for
                            the content, privacy policies or practices of
                            any third party sites or services.
                        </Typography>

                        <Typography variant="h2" className="pageSubHeader">
                            Grievance / Data Protection Officer:
                        </Typography>
                        <Typography variant="body1">
                            If you have any queries or concerns about the
                            processing of your information that is available
                            with us, you may email our Grievance Officer at:<br/><br/>
                            Azorian Solutions<br/>
                            1434 Hornettown Rd,<br/>
                            Morgantown, Indiana 46160<br/>
                            United States of America<br/>
                            Email: help@azorian.solutions<br/><br/>
                            We will address your concerns in accordance with applicable law.
                        </Typography>
                    </Stack>
                </Stack>
            </Container>
        </>
    );
};

export default Page;
