import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Donation Policy | Canada to Key West Coastal Run',
  description: 'How donations work on the Canada to Key West Coastal Run website.',
}

// Site-specific text (2026-12-14). Rendered inside <main> so
// scripts/ffc-wrap-policy-pages.mjs puts it in the site's own header,
// footer, colours and fonts after `next build`.
export default function DonationPolicy() {
  return (
    <main>
      <h1>Donation Policy</h1>
      <p>
        <em>Last updated: December 14, 2026</em>
      </p>
      <h2>Where donations go</h2>
      <p>
        This website does not accept or hold donations. Every Donate button sends you to the{' '}
        <a
          href="https://secure.nationalmssociety.org/site/Donation2?df_id=63293&amp;63293.donation=form1&amp;mfc_pref=T"
          target="_blank"
          rel="noopener noreferrer"
        >
          National Multiple Sclerosis Society&apos;s donation form
        </a>
        , and your gift goes directly to the Society.
      </p>
      <h2>Tax deductibility</h2>
      <p>
        Stephen Moyer and this website are not a 501(c)(3) charity. Gifts made to the National
        Multiple Sclerosis Society, a 501(c)(3) nonprofit, may be tax-deductible as allowed by law;
        the Society sends the receipt.
      </p>
      <h2>Past fundraising</h2>
      <p>
        During the 2015 run, visitors could also give through PayPal to help with Stephen&apos;s
        direct costs. That option closed when the run ended, and no money is collected for Stephen
        through this site today.
      </p>
      <h2>Refunds and questions</h2>
      <p>
        For a receipt, refund or other question about a gift, contact the National Multiple
        Sclerosis Society. For questions about this site, email{' '}
        <a href="mailto:contact@canadatokeywestcoastalrun.org">
          contact@canadatokeywestcoastalrun.org
        </a>
        .
      </p>
    </main>
  )
}
