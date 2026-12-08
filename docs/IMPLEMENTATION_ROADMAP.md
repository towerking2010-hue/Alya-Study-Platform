# Implementation roadmap

## Gate 1 — Foundation
- [x] Repository overview and architecture decisions
- [ ] Commit all Phase 1 starter files
- [ ] Install dependencies and pass production web build
- [ ] Android Gradle sync/build
- [ ] Provision Supabase and apply schema

## Gate 2 — Accounts and sync
- Supabase signup/login/recovery, profiles, companion preference
- Authenticated APIs and authorization tests
- Web IndexedDB cache; Android Room cache and WorkManager sync
- Cross-device sync and conflict-resolution tests

## Gate 3 — AI tutor
- Free provider adapter(s), with current plan/quota verification
- Per-user quotas, rate limiting, abuse controls
- Persisted conversations and contextual retrieval
- Alya persona layered on top of academic accuracy/safety policy
- Evaluation set for explanations, math, factuality, and refusal behavior

## Gate 4 — Learning library
- Subjects, courses, modules, lessons, search, bookmarks
- Curated content metadata and attribution
- AI-assisted content generation with review workflow

## Gate 5 — Practice/workspace
- Quiz authoring, grading, explanations
- Flashcards and spaced repetition
- Notes, folders, attachments
- PDF extraction, chunking, retrieval, citations

## Gate 6 — Planning/insights
- Goals, calendar, reminders, focus timer
- Progress, mastery estimates, weak-topic detection
- Study recommendations with explanations

## Gate 7 — Companion experience
- Alya artwork/expression pack and motion states
- Accessible reduced-motion mode
- Companion selector and preference migration
- Later Marin, Waguri, and Angel packs

## Gate 8 — Release
- Security, RLS, dependency and privacy reviews
- AI quality/safety evaluations
- Web/PWA browser and accessibility matrix
- Android device/offline testing, backup/export
- Production deployment, monitoring, signing

Not publish-ready until all release gates pass.