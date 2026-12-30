# Redesign test report

## Completed locally

| Check | Result |
| --- | --- |
| Production client and server builds | Passed with Vite 8 and React 19 |
| Static rendering | Passed, 16 routes generated |
| Public page links and anchors | Passed, 340 internal links checked across 12 public pages |
| Cinematic assets | Passed, 33 desktop and 33 portrait frames present |
| Forms | Required-field browser validation checked. Four handler requests passed with an in-memory mail replacement. Incomplete input was rejected. No real email was sent. |
| Responsive layout | Visually checked at 360, 768 and 1440 pixels in the local browser. Corrected portrait framing and a career-map contrast issue during review. |
| Interactions | Tested scrolling, skip link, career-map selection and conference FAQ in the browser. |
| Accessibility | Checked semantic headings, labels, focus styling, reduced-motion rules and keyboard-operable native controls in source. A full assistive-technology audit remains outstanding. |
| Ontario references | HTTP 200 observed for all nine distinct draft source URLs. |
| Resource drafts | Five drafts, 631, 613, 607, 613 and 615 words respectively. All remain unpublished. |

## Not verified

- Lighthouse was attempted twice against the local production preview. Chrome could not launch its debugging session and reported a crash-handler startup failure. No performance, accessibility or SEO score is claimed. PageSpeed 90+ remains a target.
- Live email delivery and GA4 collection require client configuration and a real deployed integration. Browser validation and mocked handler tests do not establish delivery.
- Submission spam protection has not been implemented. The example handler is not ready for public deployment.
- Live HTTPS redirects, domain ownership, Google Ad Grants approval, screen-reader behaviour and a comprehensive keyboard audit require further verification.

## Reproduce

Run `npm run build` from the repository. This builds into `dist/` and runs `scripts/check-redesign.mjs`. It leaves the repository root unchanged. Use `npm run dev` for the development preview or `npm exec -- vite preview` for the production preview.
