# ReadList

ReadList is an IN3210 Mobile Applications Development assignment for student index **234181P**. Its domain is Books & Reading. The planned app uses Open Library for book discovery and DummyJSON for authentication. Its mandatory twist is sharing books through links that open the corresponding details screen.

ReadList supports demo sign-in and registration, restores saved sessions, and opens a protected Home tab with sign-out. Home shows fiction from Open Library and lets you submit a title or author search. Selecting a result opens the shared book route with its Open Library work ID. Favourites still includes the sample book link while saved books are being implemented.

## Quick start

Use Node.js 24 LTS (24.3 or later) and npm. [Expo SDK 58 requirements](https://expo.dev/changelog/sdk-58#tool-version-bumps)

```sh
npm ci
npm start
```

Open the project with an Expo Go client compatible with SDK 58, or press `a` for a configured Android emulator or `i` for a configured iOS Simulator on macOS. Testing the planned custom scheme will require an Expo development build.

```sh
npm run typecheck
npm run lint
```

Jest and the test script are scheduled for the testing phase.

## Demo authentication

Sign in with the sample account in the **Login user and get tokens** section of the DummyJSON documentation. Demo registration sends sample details to DummyJSON and returns to sign-in. DummyJSON simulates registration, so sign-in still requires an existing demo account. [DummyJSON auth](https://dummyjson.com/docs/auth) · [DummyJSON user creation](https://dummyjson.com/docs/users#users-add)

ReadList keeps the signed-in profile in Redux and the access and refresh tokens in Expo SecureStore. Startup validates saved sessions and tries to refresh expired access tokens. Signing out removes the saved token pair. [Expo SecureStore](https://docs.expo.dev/versions/v58.0.0/sdk/securestore/)

## Book discovery

Each search requests up to 24 works and the fields used by the book cards. RTK Query reuses inactive search results for five minutes. Press **Search** or submit from the keyboard to search, and use **Clear search** to return to fiction discovery. Cards fall back to a book icon when a cover is missing or fails to load. [Open Library Search API](https://openlibrary.org/dev/docs/api/search) · [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers)

## Project structure

- `app/` holds the root session guard, the authentication stack, the Home and Favourites tab layout, and the dynamic book details route.
- `src/features/` holds feature screens and will gain feature-specific logic as each phase adds it.
- `src/services/` defines separate RTK Query services for DummyJSON and Open Library and handles common request errors.
- `src/store/` holds the Redux store and typed hooks. Each service has its own reducer and cache in the store.
- `src/theme/` holds shared colour, spacing, typography, and radius tokens.
- `src/types/` holds types shared across features and services.
- `IMPLEMENTATION_PLAN.md` tracks the milestones, acceptance criteria, and verification.
- `AI_USAGE.md` records the assistance used during development.
