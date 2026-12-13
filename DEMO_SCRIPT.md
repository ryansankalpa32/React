# ReadList demonstration

**Total running time 3:00.** Use a ReadList development build connected to Metro. Prepare an existing DummyJSON demo account and a second app or Android terminal for opening the shared link. Keep the recording on-screen during the restart so viewers can see the saved favourite afterward.

## App walkthrough · 0:00–1:00

| Time | Show |
| --- | --- |
| 0:00–0:10 | Sign in with a public demo account. Home loads live Open Library results. |
| 0:10–0:20 | Browse a few results and open a book. Show the cover, author, description, and subjects. |
| 0:20–0:30 | Tap Add to favourites, go back, and open Favourites to show the book. |
| 0:30–0:45 | Close and reopen ReadList. Show the restored session and the same favourite. |
| 0:45–1:00 | Open the saved book, tap Share book, and show the title and link in the share sheet. Open the link and show the corresponding Details screen. |

## Architecture walkthrough · 1:00–3:00

| Time | Discuss |
| --- | --- |
| 1:00–1:20 | Show `app/` and `src/features/`. Explain the protected tabs and shared dynamic book route. |
| 1:20–1:45 | Show the store and RTK Query APIs. Walk from Open Library search to a work ID, independent Details request, and cached author lookups. |
| 1:45–2:10 | Show session and token storage modules. Explain SecureStore, the minimal Redux profile, and account-specific favourites in AsyncStorage. |
| 2:10–2:30 | Show the Jest output and two examples, such as duplicate favourites and malformed work IDs. |
| 2:30–3:00 | Walk through the share link generator, `+native-intent.ts`, the auth check in Details, and one-time pending ID consumption after sign-in. |
