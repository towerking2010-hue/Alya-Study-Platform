# Itsuki Study Club reference audit — 2026-12-08

This document records only what is directly visible in the user-supplied screenshots. It is a verified partial audit, not a claim that every Itsuki feature has been discovered. Screenshots show the signed-in desktop web app, the Plans page, the usage explanation, and part of the Account theme gallery.

## 1. Signed-in workspace

Visible left navigation:
- New chat
- Search chats
- Notes
- Conversation history grouped under a date heading (example: "Today" with a conversation named "Call with Itsuki")
- Join our Discord
- Memory
- Account
- Log out

Visible workspace controls:
- Tutor/character selector labelled "Itsuki" with a dropdown affordance
- Plan button
- Central learning prompt: "What do you want to learn?"
- Message composer with attachment control
- Voice-call control
- Send control
- Theme toggle in the lower-right corner

The screenshot does not establish the exact supported attachment formats, whether voice calls are audio-only/video, or the complete character selector contents.

## 2. Plans and visible entitlements

The screenshots show three plan columns, but the plan names, prices, billing periods, and the top portions of the cards are not visible. Do not infer those missing details.

### Left plan column (name not visible)
Visible allowances:
- 3 new videos per week
- 50 chat answers per week
- 5 quizzes per week
- 5 flashcard decks per week

Visible inclusions:
- Itsuki as your tutor
- Calls with Itsuki: 10 minutes a week
- Notes and saved-video replays included

### Middle plan column (name not visible)
Visible allowances:
- 25 new videos per billing month
- 300 chat answers per billing month
- 60 quizzes per billing month
- 60 flashcard decks per billing month

Visible inclusions:
- All six tutors: Itsuki, Ichika, Nino, Miku, Yotsuba and Alya
- The five sisters teaching together in one chat
- Six themes, one for each tutor
- Video downloads with no watermark, ahead of Free in line
- Calls with Itsuki, Ichika, Nino, Miku and Yotsuba: 120 minutes a month
- Notes and saved-video replays included

### Right plan column (name not visible)
Visible allowances:
- 60 new videos per billing month
- 750 chat answers per billing month
- 150 quizzes per billing month
- 150 flashcard decks per billing month

Visible inclusions:
- All six tutors: Itsuki, Ichika, Nino, Miku, Yotsuba and Alya
- The five sisters teaching together in one chat
- Six themes, one for each tutor
- Video downloads with no watermark, ahead of Free in line
- Answers, quizzes and flashcards from a smarter model than Free and Lite
- Calls with Itsuki, Ichika, Nino, Miku and Yotsuba: 300 minutes a month
- Notes and saved-video replays included

## 3. Usage accounting rules shown on Plans page

The page explains these rules:
1. Notes and rewatching saved videos do not use an allowance.
2. Only a newly generated video uses the video allowance. Rewatching a saved video or receiving an existing video does not.
3. A chat answer counts once Itsuki starts writing it. Stopping it after that does not return the answer to the allowance.
4. Asking Itsuki in chat to make a video or quiz uses one chat answer, plus the new video's or quiz's allowance. The Video and Quiz buttons only use their own allowance.
5. A flashcard deck counts once it is made, whether from Create flashcards, New cards, or asking Itsuki for flashcards in chat. A deck that fails or is stopped first does not count. Asking for them in chat uses no chat answer. Studying a deck never uses an allowance.
6. Requests in progress use a spot in the allowance until they finish.
7. Call time counts from when the answers start until the call ends, at least a minute for any call you talk in. Calls also stop at an hour a day.
8. Friends & Family has a fair-use limit for each person each month. The page says normal use, even using every allowance, stays under it.
9. Extra videos from a pack are used only for new videos, and only after the plan's run out. Rewatching a saved video or receiving an existing video never uses one.
10. Daily usage and request limits still apply to every plan. Reaching a limit pauses new requests; it does not add a charge. Lite's answers, quizzes and flashcards come from the same model as Free's. On Pro, after heavy use in one day (photos and files count for more), the rest of that day's answers, quizzes and flashcards come from the Free plan's model; the smarter one returns at midnight, New York time.

## 4. Account appearance and themes

The Account screenshot shows a theme gallery with at least these visible cards:
- Default
- Christmas
- Itsuki Lite
- Ichika Lite
- Additional theme cards are partially visible below the fold; their labels are not readable in the supplied image.

The main workspace screenshot is shown in both light and dark appearance. A sun/moon-style control is visible in the bottom-right corner. The screenshot alone does not prove whether light/dark is a separate global setting or a theme choice.

## 5. Alya feature-parity requirements derived from this evidence

Alya must provide equivalent workflows, implemented with original Alya branding and assets:

### Workspace and navigation
- Persistent sidebar with New chat, Search chats, Notes, dated chat history, Memory, Account, and Log out.
- A tutor/companion selector.
- A prominent learning-focused empty state and composer.
- File attachment and voice-call entry points.
- Visible plan access and a light/dark appearance control.
- A community link is optional product policy; if implemented, use Alya's own community destination.

### Notes and memory
- Dedicated notes workspace.
- Saved-video replay/library integration with notes.
- A user-visible memory area with clear controls and privacy explanations.
- Saved notes and replaying saved media must not consume generation allowances.

### Learning generation
- Chat answer generation.
- New educational video generation.
- Quiz generation.
- Flashcard deck generation and a separate study/review flow.
- Group tutoring with multiple companions in one chat, if included in Alya's chosen product scope.
- Video downloads and watermark policy.
- Tutor/companion-specific themes.

### Calls
- Voice-call workflow with per-plan minute allowance.
- Transparent call-time accounting and daily cap.
- Define exactly when billable minutes start and stop.

### Plans and fair usage
- Plan-based quotas for videos, chat answers, quizzes, flashcard decks, and calls.
- Weekly versus billing-month quota windows as configured by each plan.
- Clear entitlement comparison.
- Daily request/usage limits in addition to monthly/weekly allowances.
- Requests in progress reserve quota until completion.
- Failed/stopped generation counting rules must be explicit and fair.
- Replaying existing saved videos must not count as a new video.
- Studying an existing flashcard deck must not count as deck creation.
- Chat-triggered video/quiz creation must account for both the chat answer and the generated item; dedicated Video/Quiz actions must follow their own quota rules.
- A no-surprise billing policy: reaching a quota pauses the relevant action and never silently creates a charge.
- Model-tier degradation/fallback rules must be disclosed and enforced if Alya offers multiple model tiers.
- Extra quota packs, if offered, are consumed only according to clearly documented rules.
- Family/group plans, if offered, need per-member fair-use limits.

## 6. Not yet verified — further evidence required

The supplied screenshots do not establish:
- Sign-up, login, password reset, Google/Apple sign-in, or account deletion flows.
- Search behavior, filters, chat renaming/deletion/archive/export, or conversation retention.
- Actual Notes editor, note organization, or saved-video library interface.
- Memory creation, editing, deletion, or data controls.
- Full account settings, profile settings, language, privacy, accessibility, notifications, or security settings.
- Exact theme list, theme application behavior, and whether themes are gated by plan.
- Actual video generation interface, output format, duration, quality, editing, playback, downloads, and sharing.
- Actual quiz builder, question types, grading, explanations, retakes, or history.
- Actual flashcard creation, card editing, spaced repetition, import/export, and study modes.
- Voice-call implementation, call UI, supported tutors, and device permissions.
- Friends & Family invitation, membership, billing, and fair-use details.
- Gift-code redemption workflow (only the text link "Have a gift code? Redeem it" is visible).
- Terms, privacy policy, support workflow, or account data export.
- Mobile web behavior and native mobile applications.
- Exact plan names, prices, renewal rules, taxes, refunds, cancellation, and upgrade/downgrade behavior.

## 7. Evidence and implementation policy

- Source: six screenshots supplied by the user on 2026-12-08.
- Treat the items above as screenshot-verified only where explicitly described as visible.
- Do not invent missing plan names, prices, theme labels, or behaviors.
- Continue the audit using additional screenshots or a browser walkthrough of each menu and workflow.
- Recreate functional capabilities and comparable user journeys, not Itsuki's source code, protected artwork, name, or proprietary brand identity.
- Alya's own product decisions (including which plans or model providers to offer) must be explicit. Feature parity does not require copying another service's pricing or promising unlimited free AI.
