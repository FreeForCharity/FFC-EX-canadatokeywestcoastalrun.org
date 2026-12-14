import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy | Canada to Key West Coastal Run',
  description: 'Which cookies the Canada to Key West Coastal Run website uses.',
}

// Site-specific text (2026-12-14). Rendered inside <main> so
// scripts/ffc-wrap-policy-pages.mjs puts it in the site's own header,
// footer, colours and fonts after `next build`.
export default function CookiePolicy() {
  return (
    <main>
      <h1>Cookie Policy</h1>
      <p>
        <em>Last updated: December 14, 2026</em>
      </p>
      <h2>What cookies are</h2>
      <p>
        Cookies are small text files a website stores in your browser. They let a site remember
        choices you made.
      </p>
      <h2>Cookies this site sets</h2>
      <ul>
        <li>
          <strong>cookie-consent</strong>: remembers whether you chose Accept or Decline in the
          cookie notice, so it is not shown again. It lasts one year.
        </li>
      </ul>
      <p>This site does not use advertising or analytics cookies.</p>
      <h2>Outside services</h2>
      <p>
        Some pages show content from other services, which may set their own cookies when it loads
        or when you use it:
      </p>
      <ul>
        <li>Google Maps (the route map on the home page)</li>
        <li>
          YouTube (news video on the home page, shown in YouTube&apos;s privacy-enhanced mode)
        </li>
        <li>Embedly (a news-story card on the home page)</li>
      </ul>
      <p>
        Links to Facebook, Google Photos, Amazon, Map My Run, LinkedIn and news sites only set
        cookies if you follow them.
      </p>
      <h2>Changing your choice</h2>
      <p>
        Use the <strong>Cookie settings</strong> link at the bottom of any page, or clear this
        site&apos;s cookies in your browser.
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
