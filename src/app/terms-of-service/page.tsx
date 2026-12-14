import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Canada to Key West Coastal Run',
  description: 'Terms of use for the Canada to Key West Coastal Run website.',
}

// Site-specific text (2026-12-14). Rendered inside <main> so
// scripts/ffc-wrap-policy-pages.mjs puts it in the site's own header,
// footer, colours and fonts after `next build`.
export default function TermsOfService() {
  return (
    <main>
      <h1>Terms of Service</h1>
      <p>
        <em>Last updated: December 14, 2026</em>
      </p>
      <p>
        By using canadatokeywestcoastalrun.org you agree to these terms. The site tells the story of
        Stephen Moyer&apos;s 2015 coastal run for multiple sclerosis awareness and is hosted at no
        charge by Free For Charity.
      </p>
      <h2>Content</h2>
      <p>
        The blog posts, photos and other content belong to Stephen Moyer unless marked otherwise.
        You may share links to them; please ask before reusing photos or text elsewhere.
      </p>
      <h2>Health and training information</h2>
      <p>
        Running techniques, gear and lessons on this site describe one runner&apos;s experience.
        They are not medical advice. Check with a doctor before starting a demanding exercise
        program.
      </p>
      <h2>Donations</h2>
      <p>
        Donations are made on the National Multiple Sclerosis Society&apos;s website under its
        terms. See the <a href="../donation-policy/">Donation Policy</a>.
      </p>
      <h2>Outside websites</h2>
      <p>
        Links to other websites are provided for convenience. We are not responsible for their
        content or practices.
      </p>
      <h2>No warranty</h2>
      <p>
        The site is provided &quot;as is&quot;. Information was accurate when it was written in 2015
        and may since have changed.
      </p>
      <h2>Contact</h2>
      <p>
        <a href="mailto:contact@canadatokeywestcoastalrun.org">
          contact@canadatokeywestcoastalrun.org
        </a>
      </p>
    </main>
  )
}
