# ReadList

ReadList is a Books & Reading app for the IN3210 Mobile Applications Development assignment, student index **234181P**. Its mandatory twist is sharing an Open Library book through a `readlist://` link that opens its Details screen, including after sign-in.

## Features

- Sign in with DummyJSON, try simulated registration, restore sessions, and sign out.
- Browse fiction from Open Library or search by title or author. Details load independently and show the cover, description, authors, subjects, and publication year when available.
- Add and remove favourites from Home, Details, or Favourites. Each account has its own list on the device.
- Share a title and link using the native share sheet. ReadList preserves a valid book link through sign-in.
- Switch between light and dark mode from Home. ReadList remembers the selected theme.

## Setup and run

Use Node.js 24 LTS (24.3 or later) and npm. Android development builds require a configured Android SDK and JDK. Building for iOS requires macOS and Xcode. [Expo SDK 58 requirements](https://expo.dev/changelog/sdk-58#tool-version-bumps) · [Expo development builds](https://docs.expo.dev/develop/development-builds/create-a-build/)

```sh
npm ci
npx expo run:android
```

Use `npx expo run:ios` on macOS for the iOS equivalent. Once a development build is installed, use `npx expo start --dev-client` to start Metro and then open ReadList. For a preview with a compatible Expo Go client, use `npx expo start --go`.

Sign in with the public account in **Login user and get tokens** in the DummyJSON documentation. Demo registration sends the supplied sample fields to DummyJSON and returns to sign-in. DummyJSON simulates registration, so use an existing demo account to sign in. [DummyJSON authentication](https://dummyjson.com/docs/auth) · [DummyJSON user creation](https://dummyjson.com/docs/users#users-add)

## Architecture and storage

ReadList uses Expo SDK 58, React Native, TypeScript, Expo Router, Redux Toolkit, RTK Query, React Hook Form, Zod, Expo SecureStore, AsyncStorage, Feather icons, ESLint, and Jest.

| Path | Responsibility |
| --- | --- |
| `app/` | Expo Router entry, auth stack, protected Home and Favourites tabs, book routes, and native URL handling. |
| `src/features/auth/` | Forms, schemas, signed-in profile, session restoration, and secure token storage. |
| `src/features/books/` | Discovery, normalization, book details, share links, and pending book state. |
| `src/features/favourites/` | Per-account Redux state and AsyncStorage persistence. |
| `src/services/` | RTK Query services, separate API caches, and shared error mapping. |
| `src/store/` | Store registration and typed Redux hooks. |
| `src/theme/`, `src/components/` | Theme state, palette, shared controls, and feedback. |
| `__tests__/` | Expo Jest tests for validation, transformations, navigation state, and preferences. |

Redux stores a minimal signed-in profile, favourites, the current theme, and a pending book ID. The access and refresh tokens stay in Expo SecureStore on native builds. Startup validates the saved session and tries to refresh expired access tokens. Signing out removes the saved token pair. AsyncStorage keeps favourites under a separate key for each DummyJSON account ID and stores the device theme under its own key. [Expo SecureStore](https://docs.expo.dev/versions/v58.0.0/sdk/securestore/) · [AsyncStorage API](https://react-native-async-storage.github.io/async-storage/docs/api/)

Home requests up to 24 works with the fields its cards use. Details requests the work by ID and looks up up to two author records when the work provides references instead of names. RTK Query caches search and work responses for five minutes and author records for fifteen minutes after their last subscriber leaves. [Open Library Search API](https://openlibrary.org/dev/docs/api/search) · [Open Library Books API](https://openlibrary.org/dev/docs/api/books) · [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers)

## Sharing and deep links

The Share book button sends the title and a link such as `readlist://book/OL82563W`. The Expo Router native intent handler maps that URL to the book route. When a valid link arrives while signed out, ReadList keeps the work ID in memory and opens it once after a successful sign-in. Invalid book URLs display feedback and a Back button. [Expo Router native intents](https://docs.expo.dev/router/advanced/native-intent/)

Use an installed ReadList development build and a running Metro server for these checks. Connect the development build to Metro before testing a process restart.

```sh
# Android — open while the app is running
adb shell am start -W -a android.intent.action.VIEW -d "readlist://book/OL82563W" com.readlist.app
# Android — stop the app and repeat the command for a cold start
adb shell am force-stop com.readlist.app
# iOS Simulator
xcrun simctl openurl booted 'readlist://book/OL82563W'
```

Check the same link with a signed-in session and after signing out. Confirm that a second tap of the same link leaves one copy of that Details screen. Try `readlist://book/OL82563M` and `readlist://book/` to see the invalid-link state. Expo Go uses its own scheme, so use the development build to verify `readlist://`.

## Checks and submission

```sh
npm run typecheck
npm run lint
npm test
```

Use the [manual checklist](MANUAL_TESTING.md) for device verification and the [demo script](DEMO_SCRIPT.md) for the three-minute recording. Review the [AI usage record](AI_USAGE.md) before submission.

## Known limitations

DummyJSON registration is simulated. Open Library may omit covers and metadata, throttle requests, or be temporarily unavailable. Favourites and the theme are stored on the device. Author lookup is capped at two records per work.

## Screenshots

Captured from the localhost preview at a mobile viewport size.

| Required view | Capture |
| --- | --- |
| Login | [Sign in to ReadList](docs/screenshots/login.png) |
| Home | [Discover books and search](docs/screenshots/home.png) |
| Details | [A live Open Library work](docs/screenshots/details.png) |
| Favourites | [A saved book](docs/screenshots/favourites.png) |
| Sharing twist | [Confirmation after copying the ReadList link](docs/screenshots/sharing.png) |

## Key decisions draft

**Student to review and rewrite in your own words.**

1. Details fetches by a normalized Open Library work ID. Search, Favourites, and external links can open the same route, and a recipient can load the work directly without a search cache.
2. Redux keeps the current profile and preferences available to screens. SecureStore holds the native token pair, and per-account AsyncStorage keys make saved books available after a restart without mixing readers.
3. Expo Router accepts the book link at the root. The screen waits for session restoration before choosing whether to load the work or remember its ID for after login. The signed-in layout consumes the ID once.
4. The two RTK Query APIs cache data separately. Small search projections and bounded author lookups limit requests to Open Library.
