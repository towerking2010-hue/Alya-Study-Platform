# Implementation roadmap

## Gate 0 — Itsuki feature-parity audit
- [x] Create evidence-based parity inventory and acceptance checklist in docs/ITSUKI_FEATURE_PARITY.md
- [ ] Inspect every public route and navigation item on the live Itsuki site
- [ ] Inspect authenticated flows, upload handling, video generation, quizzes, notes, dashboard, settings, and plan limits
- [ ] Convert every confirmed feature into an Alya acceptance test

- [ ] Chat-first shell: new/search chats, history, tutor selector, plan entry, attachment/call composer actions, theme toggle, community, Memory, Account, logout
- [ ] Six-tutor roster and combined group-teaching chat, with Alya as the primary original companion
- [ ] Voice-call workflow, visible call-minute allowance, daily cap, and fair-use controls
- [ ] Account theme gallery with default, seasonal, and companion themes
- [ ] Plan comparison page with video/chat/quiz/flashcard quotas, model tiers, queue priority, and download entitlements
- [ ] Quota ledger matching screenshot-confirmed charging rules, including no charge for replay/study, request reservation, failure handling, and New York midnight model reset where applicable
- [ ] Gift-code redemption, terms, and support entry points
- [ ] Keep unknown features marked for verification; never assume they do not exist

## Gate 1 — Foundation and build health
- [x] Repository overview and architecture decisions
- [x] Commit Phase 1 starter files
- [ ] Install dependencies and pass production web build
- [ ] Android Gradle sync/build
- [ ] Provision Supabase and apply schema

## Gate 2 — Accounts and sync
- [ ] Supabase signup/login/recovery and Google sign-in
- [ ] Profiles, preferences, authenticated APIs, and authorization tests
- [ ] Web IndexedDB cache; Android Room cache and WorkManager sync
- [ ] Cross-device sync and conflict-resolution tests

## Gate 3 — AI tutor and homework understanding
- [ ] Free provider adapter(s), with current plan/quota verification
- [ ] Per-user quotas, rate limiting, abuse controls
- [ ] Multi-turn persisted conversations, streaming, retry, stop generation
- [ ] Step-by-step explanations and academic evaluation suite
- [ ] Photo and PDF upload, OCR/document extraction, contextual retrieval, citations
- [ ] Alya persona layered on top of academic accuracy/safety policy

## Gate 4 — Video learning
- [ ] Research and select a genuinely free/affordable video-generation path
- [ ] Generate lesson outlines/scripts and visual lesson output
- [ ] Curated video discovery, player, captions/transcripts
- [ ] Save generated and curated lessons to the personal library
- [ ] Verify video workflow against the live reference

## Gate 5 — Quizzes and personal workspace
- [ ] Generate quizzes from prompts and uploaded study material
- [ ] Grading, answer explanations, review, retry, and saved attempts
- [ ] Notes, folders, attachments, and saved AI answers
- [ ] Personal dashboard with recent activity and saved resources
- [ ] Flashcards and spaced repetition as Alya enhancements

## Gate 6 — Learning library and planning
- [ ] Subjects, courses, modules, lessons, search, bookmarks
- [ ] Curated content metadata and attribution
- [ ] Goals, calendar, reminders, focus timer
- [ ] Progress, mastery estimates, weak-topic detection
- [ ] Study recommendations with explanations

## Gate 7 — Companion experience
- [ ] Original Alya artwork/expression pack and motion states
- [ ] Accessible reduced-motion mode
- [ ] Companion selector and preference migration
- [ ] Later Marin, Waguri, and The Angel packs

## Gate 8 — Release
- [ ] Security, RLS, dependency and privacy reviews
- [ ] AI quality/safety evaluations and workflow acceptance tests
- [ ] Web/PWA browser and accessibility matrix
- [ ] Android device/offline testing, backup/export
- [ ] Production deployment, monitoring, signing

Alya is not feature-parity complete or publish-ready until every confirmed applicable item in the parity checklist and all release gates pass. Unknown Itsuki functionality must be investigated, not silently omitted.
