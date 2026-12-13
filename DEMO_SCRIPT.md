# ReadList three-minute presentation

Record the app in a phone-sized view for the first minute and switch to the IDE for the remaining two minutes. Use a book with a cover and description. Open the code tabs and run the checks before recording. Trim typing and network waits while keeping the result of each action visible.

## App walkthrough · 0:00–1:00

| Time | Show on screen | Say |
| --- | --- | --- |
| 0:00–0:12 | Show the sign-in screen. Submit it empty to show validation, then cut to a successful demo sign-in. | “ReadList helps readers discover and save books. The sign-in form checks required fields, and DummyJSON authenticates my demo account.” |
| 0:12–0:25 | Browse Home, submit a short title search, and open a result. Show its cover, author, and description. | “Home shows live results from Open Library. Selecting a result opens the full work details.” |
| 0:25–0:44 | Save the book, open Favourites, and show the same book after a restart. Switch to dark mode briefly if time allows. | “I can save this title with one tap. After reopening the app, the book is still in this account’s favourites. The app also remembers my theme.” |
| 0:44–1:00 | Tap **Share book** and show the title and link. Open the link and show Details if using a development build. | “The twist is a shareable book link. It carries the work ID so another reader can open this exact book.” |

## Technical walkthrough · 1:00–3:00

| Time | Show on screen | Say |
| --- | --- | --- |
| 1:00–1:22 | `src/features/auth/authSchemas.ts` and `src/features/auth/tokenStorage.ts`. Highlight the schema and the SecureStore call. | “React Hook Form uses Zod to validate sign-in and registration. Native builds keep the access and refresh tokens in Expo SecureStore. Redux holds a minimal profile. On startup the app checks the saved session, and signing out clears the tokens.” |
| 1:22–1:40 | `app/_layout.tsx` and `src/features/books/bookRoutes.ts`. Highlight the protected tabs and typed work ID. | “Expo Router protects the Home and Favourites tabs until sign-in. The shared Details route takes a typed work ID. Search, favourites, and shared links all use that same screen.” |
| 1:40–2:01 | `src/services/openLibraryApi.ts` and the request feedback in Home. Show a short empty-search capture if available. | “RTK Query handles Open Library search, work details, and author lookups. The app normalizes inconsistent fields, caches responses, and shows loading, empty, and error states. A failed request offers Retry.” |
| 2:01–2:19 | `src/store/store.ts` and `src/features/favourites/favouritesStorage.ts`. Highlight the account-specific key. | “Redux Toolkit keeps favourites synchronized across screens. AsyncStorage saves a separate list per account. Saving and restoring the theme uses its own key.” |
| 2:19–2:39 | `app/+native-intent.ts` and `src/features/books/pendingBook.ts`. Point to the one-time pending ID. | “A ReadList link is validated before opening Details. When it arrives while signed out, the app remembers the work ID and opens it once after sign-in. A malformed book link shows an error.” |
| 2:39–3:00 | Show the terminal checks, recent Git commits, and the **Key decisions** section of the README. | “TypeScript and ESLint pass, and nine Jest tests cover validation, data and link handling, and persistence logic. The README explains why Details fetches by work ID. That lets a shared link open the book independently of Home. The Git history shows the stages of the work.” |

## If recording the localhost preview

Use the [localhost preview](http://localhost:8082/) in a mobile viewport. For the restart segment, reload, sign in again with the same demo account, and reopen Favourites. This shows that the favourites persisted. The preview starts a new sign-in session after a refresh.

For sharing, show the title and `readlist://book/OL82563W` payload from **Share book**. If the browser copies it, paste it into a text editor. Then open the equivalent [browser book URL](http://localhost:8082/book/OL82563W) in a fresh session and show how it returns to Details after login. Say “This is the browser preview of the link flow. The native scheme is registered on Android and iOS, and device verification is pending.” Use this line in place of the sharing narration above.

## Prepare the evidence

```sh
npm run typecheck
npm run lint
npm test
git log --oneline -6
```

Keep the [README](README.md), [manual checklist](MANUAL_TESTING.md), and [five screenshots](docs/screenshots/) open. The screenshots can cover an API delay, with the recording showing the actual sign-in, favourite, and share actions. Rewrite the draft key decisions in your own words before recording that section.
