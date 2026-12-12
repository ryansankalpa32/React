# ReadList

ReadList is an IN3210 Mobile Applications Development assignment for student index **234181P**. Its domain is Books & Reading. The planned app uses Open Library for book discovery and DummyJSON for authentication. Its mandatory twist is sharing books through links that open the corresponding details screen.

The foundation includes a native Expo Router welcome screen, strict TypeScript, centralized theme tokens, and ESLint.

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

## Project structure

- `app/` holds the root layout and lightweight route entry points.
- `src/features/` holds feature screens and will gain feature-specific logic as each phase adds it.
- `src/theme/` holds shared colour, spacing, typography, and radius tokens.
- `IMPLEMENTATION_PLAN.md` tracks the milestones, acceptance criteria, and verification.
- `AI_USAGE.md` records the assistance used during development.
