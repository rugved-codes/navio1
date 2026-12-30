# Integration notes

## Forms

The four forms share a minimal contact name and reply email. The involvement and sponsor forms also ask for an interest, and enquiries include a message. Registration requests information only. The pages explain this distinction.

Without a configured endpoint, the form opens an email draft for the visitor to send. It does not claim a submission succeeded or record a conversion. The email address remains visible.

`apps-script/public-enquiries/Code.gs` contains the draft email handler. It has been tested with a local mail replacement only. Public deployment is pending the client's approved delivery and data-handling arrangements, including spam protection.

After the client provides an approved endpoint, set `VITE_NAVIO_FORM_ENDPOINT` in a local build environment file. The browser expects a JSON response with `ok: true` after delivery succeeds. A failed or unreadable response displays an error. Verify actual delivery before relying on the integration.

## Analytics

Set `VITE_NAVIO_GA4_ID` to the approved GA4 measurement ID for a build. Analytics is disabled when the ID is absent and is loaded only after the visitor opts in through the footer. The implementation sends `registration_request_success`, `get_involved_success`, `sponsor_success` or `contact_success` after a confirmed submission. The registration event represents an information request. Configure a distinct registration completion event once the client approves a registration process. The implementation does not send form fields or count page views as conversions.

The organization must configure key events in GA4 and import them into Google Ads. No advertising or remarketing integration is included.

## Resource approval

Review `docs/resource-drafts/`. Once the client approves a draft, add its slug to `approvedResourceSlugs` in `content/resource-drafts.js` and run `npm run render:resources`. The next build includes its HTML route and hub link. Unapproved drafts remain outside the public bundle.
