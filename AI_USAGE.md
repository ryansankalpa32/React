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

## Student review

**Student to complete.** Record any actual corrections you make to AI-generated work, the reason for each correction, and the checks you perform. Review the split between routes and features, the TypeScript alias, and the Expo startup and verification commands so you can explain them during the demonstration.
