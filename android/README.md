# DARE Schools Android release track

DARE Schools is being prepared as an installable PWA and a Trusted Web Activity (TWA) Android package. The Android wrapper must be more than a bare website launcher: the published product needs demonstrable learner value, age-appropriate navigation, offline access to previously opened learning pages, safe resource discovery and tested recovery from network failures.

## Current website foundation

- Production origin: https://schools.dare.co.zw
- Web manifest: /manifest.webmanifest
- Service worker: /sw.js
- Offline fallback: /offline.html
- Privacy policy: /privacy
- Child safety standards: /safety
- Digital Asset Links: /.well-known/assetlinks.json (must be populated after the final Android app signing certificate is available)

## Play release requirements

- New standard Android app submissions must target Android 16 / API 36 or higher as of 31 August 2026. Recheck the Play Console requirement immediately before submission.
- Use an Android App Bundle (.aab), a unique application ID, a release signing key stored outside GitHub, and Play App Signing.
- Generate and test a 512x512 Play listing icon, feature graphic, phone/tablet screenshots and store listing.
- Complete Data safety, Target audience and content, Ads declaration and IARC content rating accurately.
- Because DARE Schools serves primary and secondary learners, treat it as a child/family product until the operator makes and documents the final target-audience decision. Meet Families requirements for content, SDKs, data practices, external links and child-safe functionality.
- The operator must publish a verified privacy contact and a monitored child-safety reporting channel. The policies in this repository are a starting point and must be reconciled with real hosting, AI, analytics and repository data flows before release.
- Test the complete experience on supported Android phones, slow networks, offline/online transitions, accessibility settings and current Android versions.

## Trusted Web Activity ownership verification

After producing the final signed Android app, obtain its SHA-256 signing-certificate fingerprint from the Play App Signing or release signing configuration. Publish the corresponding Digital Asset Links statement at:

https://schools.dare.co.zw/.well-known/assetlinks.json

Do not commit private signing keys or upload keystores to this repository. The current assetlinks file is intentionally empty until the actual package ID and certificate fingerprint are confirmed.

## Release gate

Do not submit to Google Play until the website deployment is stable, DSpace discovery and item access are tested, child-safety reporting is staffed, privacy disclosures are accurate, and the signed Android bundle passes internal testing.
