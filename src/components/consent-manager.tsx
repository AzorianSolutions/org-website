"use client";

import { CookieBanner, CookiePreferences, RecallButton, initCookieYes, useConsentActions } from "@cookieyes/nextjs";
import "@cookieyes/nextjs/styles.css";
import {Link} from "@mui/material";
import {ga4} from "@cookieyes/scripts";
const gaId = process.env.NEXT_PUBLIC_WEB_GA_ID;

initCookieYes({
  mode: "cookie-only", // no backend needed
  regulation: "GDPR",
  ...(process.env.NODE_ENV === "production" && gaId ? {integrations: [ga4({measurementId: gaId})]} : {})
});

export function CookieYesRoot() {
  return (
    <>
      <CookieBanner />
      <CookiePreferences />
      <RecallButton />
    </>
  );
}

export function CookieSettingsLink() {
  const {showPreferences} = useConsentActions();
  return (
    <Link component="button" type="button" onClick={() => showPreferences()}
      sx={{alignSelf: 'flex-start', textAlign: 'left', color: '#B5C9DB', font: 'inherit', '&:hover': {color: 'white'}}}>
      Cookie Settings
    </Link>
  );
}
