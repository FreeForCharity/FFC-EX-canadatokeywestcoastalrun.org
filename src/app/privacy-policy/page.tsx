import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Canada to Key West Coastal Run',
  description: 'How the Canada to Key West Coastal Run website handles visitor information.',
}

// Site-specific text (2026-12-14). Rendered inside <main> so
// scripts/ffc-wrap-policy-pages.mjs puts it in the site's own header,
// footer, colours and fonts after `next build`.
export default function PrivacyPolicy() {
  return (
    <main>
      <h1>Privacy Policy</h1>
      <p>
        <em>Last updated: December 14, 2026</em>
      </p>
      <p>
        This policy covers canadatokeywestcoastalrun.org, the website of Stephen Moyer&apos;s 2015
        run from St. Stephen, New Brunswick to Key West, Florida to raise awareness for multiple
        sclerosis. The site is hosted and maintained at no charge by Free For Charity, a 501(c)(3)
        nonprofit.
      </p>
      <h2>What we collect</h2>
      <p>
        The site has no accounts, sign-up forms or comment forms, and it does not collect your name,
        email address or payment details. If you email us, we only use your message to reply.
      </p>
      <p>
        Like every website, the web host records basic technical information (such as IP address,
        browser type and the page requested) in server logs to keep the site running and secure.
      </p>
      <h2>Cookies</h2>
      <p>
        The site sets one cookie to remember your cookie choice. See the{' '}
        <a href="../cookie-policy/">Cookie Policy</a> for details, including the outside services
        some pages show.
      </p>
      <h2>Donations</h2>
      <p>
        The site does not take donations. The Donate buttons go to the National Multiple Sclerosis
        Society&apos;s own secure donation form, and the Society&apos;s privacy policy applies to
        anything you enter there. See the <a href="../donation-policy/">Donation Policy</a>.
      </p>
      <h2>Outside links and services</h2>
      <p>
        Pages link to and show content from other sites, such as YouTube, Google Maps, Google
        Photos, Facebook, Amazon and news sites. Those sites have their own privacy policies.
      </p>
      <h2>Children</h2>
      <p>
        The site is not directed at children under 13 and does not knowingly collect their
        information.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy:{' '}
        <a href="mailto:contact@canadatokeywestcoastalrun.org">
          contact@canadatokeywestcoastalrun.org
        </a>
      </p>
    </main>
  )
}
