import type { Metadata } from 'next'

// GitHub Pages serves out/404.html for any missing path. After `next build`,
// scripts/ffc-wrap-policy-pages.mjs puts this <main> inside the site's own
// header and footer (the cloned home page), the same way as the policy pages.
export const metadata: Metadata = {
  title: 'Page not found | Canada to Key West Coastal Run',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>
        Sorry, that page is not on this site. Some pages moved when the site was archived after the
        2015 run.
      </p>
      <p>
        <a href="./">Go to the home page</a>, <a href="./blog/">read the blog</a> or{' '}
        <a href="./gallery-2/">see the gallery</a>.
      </p>
    </main>
  )
}
