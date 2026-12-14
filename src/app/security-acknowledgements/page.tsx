import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Security Acknowledgements | Canada to Key West Coastal Run',
  description:
    'People who have reported security problems with the Canada to Key West Coastal Run website.',
}

// Site-specific text (2026-12-14). Rendered inside <main> so
// scripts/ffc-wrap-policy-pages.mjs puts it in the site's own header,
// footer, colours and fonts after `next build`.
export default function SecurityAcknowledgements() {
  return (
    <main>
      <h1>Security Acknowledgements</h1>
      <p>We thank the people who responsibly report security problems with this site.</p>
      <p>
        No reports have been received yet. This page will list researchers, with their permission,
        once a report is confirmed.
      </p>
      <p>
        To report a problem, see the{' '}
        <a href="../vulnerability-disclosure-policy/">Vulnerability Disclosure Policy</a>.
      </p>
    </main>
  )
}
