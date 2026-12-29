# Toi Studio — independent audit edition

**Сынақ нұсқасы / noncommercial test demo** — no real accounts, money, customer data, or external booking. Do not enter personal data. The static GitHub Pages demo uses browser-local simulated sign-in and usage; those controls are intentionally not production access control.

## Project
- Static demo: three product formats (site, PNG, 15-second video), 32 reusable designs per format with 20 event types, including combined celebrations. The underlying stationery assets are shared across formats; the video and PNG editors use a distinct portrait export layout. 5 lifetime demo credits are shared across formats. PNG and video stay local; MP4 if the browser supports it, otherwise WebM. Video audio can be one of the ten original cues or a user-selected file saved in the private, local IndexedDB music library after permission confirmation. The server deployment is unchanged and does not implement media exports.
- Original Kazakh-style invitation editor, 26 original base templates plus six new celebration options in the static demo with fictional, varied examples and seven supported layout styles (including legacy); four original textured stationery panels used in both previews and guest invitations, local assets, 10 selectable original Kazakh-style instrumental background cues with preview; invitation preview, guest RSVP interface, opt-in self-contained demo invitation links and WhatsApp sharing.
- Authenticated users receive 5 lifetime new-invitation credits. Editing is free. Deleting does not restore usage.
- Extra credits remain pending until a server-authorized administrator confirms an externally verified purchase. Payment, pricing and checkout are not enabled.

## Run the server tests
Node.js 22.13+ with SQLite:
```sh
npm run build
npm test
```
The tests use a fresh in-memory SQLite database and fictional example.test accounts. For a browser test, install Playwright and Chromium separately and run `node tests/static-demo.test.mjs`.

## Static demo
Serve the contents of `demo/` with a static HTTP server or GitHub Pages. All paths are relative, no backend is necessary. Login and quotas are simulated, not trustworthy for production. The demo is not a production SaaS, does not take payments, and has no hosted invitation database. Consent-based static links carry invitation text, style, date, selected music and optional explicitly included WhatsApp number in the URL fragment. Photos and local project identifiers are excluded. A shared link is a snapshot, not revocable or editable; a new link is needed after changes. No data leaves the browser via an application backend. Custom audio is saved only in this browser, with bulk import (50 files per batch, 30 MB each, 300 tracks/512 MB total subject to browser storage availability), SHA-256 deduplication, search, playback and deletion. It can be reused in site previews and rendered videos. Shared site links deliberately omit local audio and use the selected built-in track instead; a server-backed, moderated and licensed public music catalog is not implemented. Browser data clearing removes the local library. The cabinet supports filtering, search and direct sharing/export from saved projects. Direct RSVP via WhatsApp requires the host number to be deliberately included; no centralized response collection.

## Server deployment — not configured
Apply SQL migrations 0000 then 0001 to a **new** D1 database. Build using npm. The Worker requires a trusted authentication dispatch layer that authenticates the user and removes caller-supplied identity headers before adding verified values. AUTH_TRUSTED_DISPATCH must default to unset; enable only when a verified private gateway is in place. Never expose a Worker that trusts those headers directly to the public. The identity gateway must also supply the sign-in/session and sign-out endpoints. Admin email is a server-only environment variable. No credentials are included.

The quota is enforced inside SQLite triggers as well as at the API boundary. The backend never trusts the client for ownership or quota. Credit approval is a one-time conditional update requiring administrator authorization; payment provider integration is not present. Public invitations require consent.

## Browser-size test
The public demo includes `audit-layout.html` with same-origin 1920×1080, 1280×720 and 390×844 frames. It is a no-index QA utility, not a customer dashboard. The demo retains no-index and fictitious local sign-in. The current images are illustrative; real customer photographs have not been substituted.

## Independent audit checklist
- Attempt access to another user's invitation, admin routes, and RSVP records.
- Verify cross-origin mutations denied; verify trusted auth boundary cannot be spoofed.
- Test fifth and sixth invitation, deletion, concurrent inserts, edits, credit approvals and repeated approvals.
- Verify mobile layout, fonts/images, photo resize, RSVP, preview and share UX.
- Before production: test identity gateway, full browser flows, concurrency on target D1, rate limiting, access logs without private data, hosted security headers, backups and local privacy requirements.
- Existing Toi Studio and Caspian Daryn production projects are separate and untouched.
