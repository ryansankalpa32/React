# AI usage

## Phase 1

- Tool used — OpenAI Codex.
- Work assisted — inspecting the workspace, drafting the implementation plan, building the Expo Router foundation, setting up TypeScript and ESLint, and preparing documentation and verification commands.
- Suggestions implemented — keep routes lightweight, colocate screen implementations with their features, centralize shared design tokens, and use Expo-compatible dependency versions with an npm lockfile.

## Phase 2

- Tool used — OpenAI Codex.
- Work assisted — adding the Redux store, wiring the root provider and typed hooks, configuring the two RTK Query services, and checking shared request error handling.
- Suggestions implemented — use separate caches for the two API domains and map transport and HTTP failures to messages that can be shown without exposing raw server responses.

## Phase 3

- Tool used — OpenAI Codex.
- Work assisted — building and validating the sign-in and demo registration forms, integrating DummyJSON with SecureStore-backed sessions, and guarding the welcome route.
- Suggestions implemented — send credentials through a dedicated auth client, store a minimal profile in Redux, and offer a retry when a temporary API or storage error prevents session restoration.

## Phase 4

- Tool used — OpenAI Codex.
- Work assisted — grouping authentication routes, building the bottom tabs, typing the book details route, and checking route guards and back navigation.
- Suggestions implemented — put book details on the root stack so Back returns to the tab that opened it, and keep the existing Home URL during the navigation change.
- Correction made during Android verification — limit the session entry to startup and retry states. This lets the protected navigator select the correct layout on sign-in and sign-out without a second navigation from the entry screen.

## Phase 5

- Tool used — OpenAI Codex.
- Work assisted — integrating Open Library discovery and search, normalizing works, and building and checking the Home list and reusable book cards.
- Suggestions implemented — request only the fields used by the cards, cache submitted searches, and use medium cover thumbnails with a fallback for missing images.
- Correction made during verification — scope TypeScript and ESLint to ReadList’s source. The previous workspace-wide checks also picked up an independent nested clone.

## Student review

**Student to complete.** Record any actual corrections you make to AI-generated work, the reason for each correction, and the checks you perform. Review the split between routes and features, the TypeScript alias, and the Expo startup and verification commands so you can explain them during the demonstration.
