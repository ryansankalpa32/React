# ReadList implementation plan

IN3210 Mobile Applications Development · 234181P · Books & Reading

ReadList uses Open Library for discovery, DummyJSON for authentication, and book sharing via `readlist://` as the mandatory twist. The app uses Expo and React Native with TypeScript, Expo Router, Redux Toolkit and RTK Query, React Hook Form and Zod, SecureStore, AsyncStorage, Feather icons, React Native Share, Jest, and ESLint. The two public APIs supply the backend services.

Implement one phase per approval. At each phase, explain its objective and affected files, run TypeScript, ESLint, and all relevant available tests, verify prior functionality, fix errors, review the Git diff and ignored files, update this plan, and commit using the listed message. Report the results and stop for approval. Record device coverage accurately and keep commits local.

## 1. Project initialization and foundation

- [x] Initialize Expo and Expo Router, install foundation dependencies, and configure strict TypeScript, path aliases, ESLint, and scripts.
- [x] Establish the feature-based structure, centralized design tokens, initial layout, Git ignore rules, and starter documentation.
- [x] Acceptance — Expo starts where the environment permits, the structure is maintainable, TypeScript and ESLint pass, and generated files, caches, secrets, and dependencies are ignored.

Commit `chore: initialize Expo project and application architecture`

Phase 1 verification on 12 December 2026

- A clean `npm ci` passed using the checksum-verified local npm cache after registry connection resets. Expo's offline version check reported that dependencies were up to date.
- `npm run typecheck` and `npm run lint` passed. Jest setup is scheduled for Phase 11.
- Metro started locally. Expo exported Android and iOS JavaScript bundles. The welcome title and description were confirmed through ADB on a physical Android phone connected over USB, using Expo Go 58.0.5.
- Git ignore rules were verified for dependencies, caches, route types, local secrets, and generated native and bundle output.
- iOS device runtime and standalone native builds remain unverified. Expo's Router startup warning about the production URL scheme is expected until Phase 8. npm marked ESLint 9 deprecated, and the Expo preset's current React and import plugins declare support through ESLint 9.

## 2. Redux Toolkit and API foundation

- [x] Configure the store, typed hooks, Redux Provider, shared interfaces, and reusable API error handling.
- [x] Set up separate RTK Query services for DummyJSON and Open Library and register their reducers and middleware. Leave feature screens for later phases.
- [x] Acceptance — the app can access the connected store and both API services, hooks are typed, and TypeScript and ESLint pass.

Commit `feat: configure Redux Toolkit and RTK Query services`

Phase 2 verification on 13 December 2026

- `npm run typecheck` and `npm run lint` passed. Expo exported Android and iOS JavaScript bundles with the Redux provider in the root layout.
- A local smoke check with controlled HTTP responses verified provider access, typed hook bindings, separate API caches, request origins, and rate-limit, authorization, response, network, and timeout errors.
- Jest is scheduled for Phase 11. A device was unavailable for a repeat welcome-screen test, and live API requests begin when their feature endpoints are added.

## 3. Authentication and secure session management

- [x] Build login and registration with React Hook Form and Zod. Integrate `/auth/login`, `/users/add`, `/auth/me`, and `/auth/refresh` if renewal is needed.
- [x] Store tokens in SecureStore, avoid caching or exposing raw tokens in Redux or logs, restore valid sessions, handle expiry, and clear session data on logout.
- [x] Add loading and error states, explain simulated registration and redirect to login, greet users by name, and guard authenticated content.
- [x] Acceptance — valid credentials work, invalid credentials and forms show feedback, simulated registration works, valid sessions survive restarts, logout clears sessions, and protected screens require authentication.

Commit `feat: implement authentication and secure session management`

Phase 3 verification

- `npm run typecheck` and `npm run lint` passed. Expo SDK dependency validation passed with local version data, and Expo exported Android and iOS JavaScript bundles.
- Live DummyJSON checks passed for valid and invalid login, profile lookup, token refresh, and simulated registration.
- Local smoke checks used controlled API and SecureStore responses to verify form validation, startup restore, expired and revoked credentials, storage and connection failures, logout, and exclusion of passwords and tokens from Redux actions and state.
- The Android emulator showed both empty-form messages and redirected a signed-out request for the protected welcome route to sign-in.
- The sign-in screen rendered on a physical Android phone in Expo Go over USB. The emulator surfaced a connection error when it tried DummyJSON. End-to-end login and session persistence on Android and iOS runtime remain unverified. Jest is scheduled for Phase 11.

## 4. Application navigation

- [x] Create auth and main flows, Home and Favourites bottom tabs with Feather icons, and a dynamic book route with typed ID parameters.
- [x] Protect routes, hide protected screens during session restoration, and check back navigation and logout.
- [x] Acceptance — login and registration are reachable when signed out, both tabs work when signed in, book routes accept typed IDs, and logout returns to auth.

Commit `feat: implement protected navigation and bottom tabs`

Phase 4 verification

- TypeScript and ESLint passed. Expo exported Android and iOS JavaScript bundles with the Feather tab icon font.
- Fresh Expo Router declarations required a book ID for `/book/[bookId]`. Both tabs use the same typed route helper and sample book ID to exercise navigation.
- The Android emulator redirected a signed-out request for Book Details to Login. Register returned to Login through both the Android Back action and the in-app link.
- The first signed-in Android check exposed a blank screen after login. The session entry now appears only while the session is being checked or needs a retry. The root guard selects the permitted navigator when the session changes.
- An isolated Android test build used a controlled DummyJSON response after emulator connectivity failed. It verified sign-in to Home, the book ID on Details, Back to the originating tab from both paths, Back from Favourites to Home, and sign-out. Opening Favourites after sign-out returned to Login.
- ADB did not have an authorized connection to the physical Android phone. The iOS bundle was verified, and iOS runtime testing remains unverified. Jest is scheduled for Phase 11.

## 5. Open Library API integration and Home screen

- [x] Type and normalize `/search.json` results, work IDs, and optional metadata. Retrieve and cache books with RTK Query.
- [x] Build a FlatList and reusable cards for covers, titles, authors, and years. Support fallbacks, loading, error, retry, empty results, and rate limits. Add basic search if it fits after compulsory work.
- [x] Acceptance — real books display, missing metadata is handled, all request states work, and selection opens Details with the work ID.

Commit `feat: integrate Open Library API and book discovery screen`

Phase 5 verification

- The app’s RTK Query endpoint returned 24 normalized fiction works and live results for `harry potter`. A thumbnail from the fiction results returned a JPEG from Open Library.
- Controlled checks verified work ID normalization, duplicate removal, optional metadata, malformed responses, search caching, loading, empty results, HTTP 429 handling, retry, and cards that navigate with only a book ID.
- TypeScript and ESLint passed after scoping both checks to the main ReadList source. The previous workspace-wide checks picked up the separate nested clone. Android and iOS JavaScript bundle exports passed.
- An isolated Android emulator build with controlled responses verified card metadata and missing metadata, selection and Back navigation, empty search, clearing search, rate-limit recovery on Retry, and sign-out.
- Expo Go rendered the Discover books screen and search input on a physical Android phone. The USB connection dropped before a card tap could be confirmed there. Jest is scheduled for Phase 11.

## 6. Book details screen

- [ ] Validate route IDs and fetch `/works/{workId}.json` independently. Render covers, titles, string or object descriptions, subjects, and author information with bounded requests.
- [ ] Create reusable details components and handle loading, retry, errors, invalid IDs, and unavailable books.
- [ ] Acceptance — a valid direct route displays details without visiting Home, invalid and unavailable books get feedback, and only the ID passes through navigation.

Commit `feat: implement independent book details screen`

## 7. Favourites and persistent storage

- [ ] Add a Redux favourites slice, deduplicated toggles on Home and Details, and a Favourites tab with an empty state.
- [ ] Persist and restore favourites with account-specific AsyncStorage keys. Handle invalid stored data and storage failures.
- [ ] Acceptance — additions and removals stay synchronized across screens, duplicates are prevented, favourites survive restarts, and accounts remain isolated.

Commit `feat: implement persistent favourites management`

## 8. Share and deep linking

- [ ] Configure `readlist://` and the dynamic book route, generate validated book links, and share the book title and link with React Native Share.
- [ ] Support warm and cold starts, preserve the intended book through login, and handle malformed input without duplicate navigation or loops.
- [ ] Document verification with an Expo development build. Obtain approval before cloud builds, large native tooling installs, or external account creation.
- [ ] Acceptance — the native share dialog sends the correct ID, links work on warm and cold starts and after login, invalid links are handled, and device verification gaps are recorded.

Commit `feat: implement book sharing and deep link navigation`

## 9. UI/UX and responsiveness

- [ ] Refine auth, Home, Details, and Favourites with a consistent book-oriented design, centralized tokens, Feather icons, and reusable buttons, inputs, and request states.
- [ ] Check safe areas, keyboard handling, contrast, screen sizes, accessibility labels, and minimum targets of 44 pt on iOS and 48 dp on Android.
- [ ] Acceptance — layouts and feedback states are consistent and usable across screen sizes with the existing UI stack.

Commit `feat: improve application design and accessibility`

## 10. Bonus feature — persistent dark mode

- [ ] Begin after compulsory functionality is implemented. Add light and dark themes, a toggle, AsyncStorage persistence, and startup restoration.
- [ ] Apply both themes to screens, reusable components, navigation, and status bar.
- [ ] Acceptance — users can switch themes, the selection survives restarts, and both themes remain readable.

Commit `feat: add persistent dark mode support`

## 11. Testing and quality assurance

- [ ] Configure Expo-compatible Jest and add at least three meaningful tests covering areas such as auth validation, favourites deduplication, ID normalization, linking, or response transformation.
- [ ] Run all tests, type checking, and linting. Remove dead code and unused dependencies and review API errors, auth security, persistence, navigation, links, responsive layouts, and accessibility.
- [ ] Acceptance — at least three meaningful tests pass, TypeScript and ESLint pass, compulsory features are implemented, and a manual checklist identifies any device-specific gaps.

Commit `test: add meaningful tests and complete quality assurance`

## 12. Documentation and submission preparation

- [ ] Complete the README with assignment details, stack, features, setup, demo credentials guidance, API references, architecture, folders, state and storage, deep links, tests, limitations, five screenshot subjects, and at least three architectural decisions for student review and rewriting.
- [ ] Complete the AI usage record with tools used, assistance and suggestions, actual corrections and reasons, and student verification areas. Leave student contributions blank until provided.
- [ ] Write `DEMO_SCRIPT.md` for up to three minutes. Allocate about one minute to login, browsing, details, favourite persistence after restart, sharing, and links. Allocate about two minutes to architecture, navigation, Redux and API services, storage, tests, and linking.
- [ ] Acceptance — audit every assignment requirement and ensure screenshots, verification, and contributions reflect work actually performed.

Commit `docs: complete project documentation and submission preparation`

## Technical risks

- Expo SDK, React Native, Router, tooling, and native modules must use matching versions. Use Expo's dependency checks and commit the npm lockfile.
- DummyJSON registration is simulated. Existing demo accounts are needed for login. Session renewal and token redaction must account for RTK Query actions and Redux DevTools.
- Open Library metadata is incomplete and rate-limited. Normalize work IDs at API and navigation boundaries, bound author lookups, and provide fallbacks.
- Favourites hydration and writes must respect account boundaries and ordering when sessions change.
- Native custom schemes require a development build for end-to-end verification. Test auth restoration and link handling together to avoid dropped destinations and repeated redirects.
