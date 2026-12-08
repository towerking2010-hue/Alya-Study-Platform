# Itsuki Study Club feature-parity programme

## Product direction

Alya Study Platform targets functional parity with the publicly observable Itsuki Study Club experience while remaining an original product: Alya identity, original interface and artwork, independently implemented code, and no copied proprietary assets or branding.

Parity means equivalent user outcomes and workflows, not a pixel-for-pixel or source-code clone.

## Evidence and audit confidence

The official site at https://itsukistudyclub.com/ could not be reliably rendered by the available public web reader during this audit. Therefore this is a living evidence-based inventory, not a claim that every private, logged-in, or newly released feature has been discovered.

Public walkthrough evidence (Itsuki Study Club screen walkthrough indexed by Stratos, Nov 2026) visibly describes:
- AI chat for step-by-step maths/homework help.
- Generating video lessons from a user prompt.
- Uploading photos of homework and PDFs.
- A quiz feature.
- Saving notes to a personal dashboard.

Public descriptions also report AI-powered question answering, video-based learning resources, interactive quizzes, free registration, Google sign-in, a Pro membership tier, and browser access across phone, tablet, and desktop. These secondary descriptions must be checked against the live product before being treated as definitive.

## Feature parity checklist

Status: planned = required but not implemented; foundation = partial technical foundation exists; verify = needs direct live-site confirmation; done = implemented and tested end-to-end.

### Entry, accounts, and platform
- [ ] Public landing page and product explanation — planned
- [ ] Free account registration — planned
- [ ] Email/password sign-in and recovery — planned
- [ ] Google sign-in — planned
- [ ] Persistent authenticated session — planned
- [ ] Responsive desktop/tablet/mobile web experience — foundation
- [ ] Installable PWA and offline shell — foundation
- [ ] Native Android app with equivalent core workflows — foundation
- [ ] Account/profile/preferences — foundation
- [ ] Verify additional identity providers, guest mode, or account deletion UX — verify

### AI study assistant
- [ ] Ask academic questions in natural language — foundation
- [ ] Multi-turn conversations and follow-up questions — planned
- [ ] Step-by-step problem solving with working — planned
- [ ] Explain at selectable difficulty/reading level — planned
- [ ] Subject-aware tutoring and examples — planned
- [ ] Conversation history and resume — planned
- [ ] Copy/export/share answers — planned
- [ ] Streaming responses, retry, stop generation — planned
- [ ] Ground answers in user-provided material where possible — planned
- [ ] Academic correctness and source/uncertainty cues — planned
- [ ] Alya persona layered over teaching quality — foundation

### Uploads and homework help
- [ ] Upload homework photos from camera/gallery — planned
- [ ] Upload PDF documents — planned
- [ ] Extract text and page context from PDFs — planned
- [ ] Image/OCR understanding for photographed questions — planned
- [ ] Ask questions about an uploaded file — planned
- [ ] Multi-file attachments and upload progress/error states — planned
- [ ] Private storage, access controls, retention/deletion controls — planned

### Video learning
- [ ] Discover/play curated educational videos — planned
- [ ] Generate a video lesson from a topic or prompt — planned
- [ ] Video lesson outline/script and visual explanation — planned
- [ ] Captions/transcript and playback controls — planned
- [ ] Save generated lessons to personal library — planned
- [ ] Validate provider availability, cost, and quota for video generation — planned
- [ ] Verify whether Itsuki video generation is AI-generated, curated, or both — verify

### Quizzes and assessment
- [ ] Generate quiz from a prompt/topic — planned
- [ ] Generate quiz from uploaded PDF/photo/material — planned
- [ ] Multiple-choice and other question types — planned
- [ ] Submit answers and receive score — planned
- [ ] Explain correct and incorrect answers — planned
- [ ] Retry/review missed questions — planned
- [ ] Save quiz attempts and results — planned
- [ ] Verify question formats, timers, difficulty settings, and exam modes — verify

### Notes and personal dashboard
- [ ] Create and edit notes — planned
- [ ] Save AI answers and explanations as notes — planned
- [ ] Save notes to personal dashboard/library — planned
- [ ] Organize, search, pin, and delete notes — planned
- [ ] Dashboard recent activity and saved resources — planned
- [ ] Verify dashboard widgets, collections, and note-format support — verify

### Plans, entitlements, and usage
- [ ] Free tier with clear usage limits — planned
- [ ] Decide deliberately whether Alya offers a paid tier — verify
- [ ] Usage meter and quota reset messaging — planned
- [ ] No surprise billing or silent paid AI fallback — required
- [ ] Verify exact Itsuki free-vs-Pro feature gates and limits — verify

### Quality and operations
- [ ] Persistent data across sessions/devices — planned
- [ ] Accessible keyboard, screen-reader, and reduced-motion support — planned
- [ ] Loading, empty, error, retry, and offline states — planned
- [ ] Privacy policy, terms, data export, and account deletion — planned
- [ ] Abuse prevention, AI rate limits, and secure file handling — planned
- [ ] Automated tests for every major workflow — planned
- [ ] Production web and Android builds — planned

## Additional Alya value beyond parity

These are Alya enhancements, not claims about Itsuki: structured courses/modules/lessons; flashcards with spaced repetition; study planner/calendar/goals/reminders; progress analytics/mastery tracking; notes/resource workspace; offline-first access and sync; later optional companion packs (Marin, Waguri, The Angel) without resetting learning data.

## Audit protocol for complete coverage

1. Inspect the live public landing page and all navigation destinations.
2. Create test accounts using each available sign-in method.
3. Capture every page, menu, modal, settings screen, and empty/error state.
4. Exercise ask → follow-up → upload → generate video → quiz → save note → revisit dashboard.
5. Record free-tier and Pro differences, limits, and upgrade prompts without purchasing anything.
6. Repeat on desktop and mobile viewport; record install/PWA behavior.
7. Convert every observed capability into a checklist item and acceptance test.
8. Re-run the checklist against Alya and require evidence for every item before calling parity complete.

## Acceptance rule

Do not describe Alya as complete feature parity until all verified applicable checklist items are implemented, tested, and documented. Unknown or inaccessible Itsuki functionality remains marked for verification rather than silently assumed absent.