# ReadList manual testing and assignment audit

Use a configured development build and a valid demo account. Record the device, OS, and result when completing pending device checks.

| Area | Steps and expected result |
| --- | --- |
| Auth and registration | Submit an empty form for field errors. Try invalid and valid demo credentials. Complete simulated registration and return to sign-in. |
| Session | Force-stop and relaunch with a saved session. Confirm the account restores. Sign out and relaunch to confirm the session was cleared. |
| Home | Browse fiction, search by title and author, clear the search, and try a query with no results. Check the missing-cover fallback and Retry after a failed request. |
| Details | Open a search result and a direct book link. Check description, author, subjects, cover, and Back. Open an invalid ID and a valid-looking unavailable ID. |
| Favourites | Add from Home, check Details and Favourites, remove from Details, then add again. Reopen and confirm the book remains. Sign in with a different demo account and confirm it has its own list. |
| Native share and links | Confirm Share book opens the OS share sheet with the title and custom link. Open a valid link from another app with ReadList running and stopped. |
| Link authentication and safety | Open a valid link signed out, sign in, and confirm Details opens once. Tap it twice while signed in. Check malformed and missing IDs, Back, and sign-out. |
| Theme | Change mode on Home, visit Details and Favourites, sign out, and check both auth screens. Restart and confirm the selected mode was restored. |
| Accessibility and layouts | Try a small screen and enlarged system text. Check keyboard behavior, safe areas, icon labels, and focus order with TalkBack or VoiceOver. |

## Assignment audit

The code covers DummyJSON auth and SecureStore, protected Expo Router tabs, live Open Library search and details, Redux Toolkit and RTK Query, persistent favourites, native share and the custom link, light and dark palettes, and Expo Jest. The README covers setup, architecture, tests, screenshots, and draft key decisions. AI usage and a timed demo script are included.

## Verification results

- Nine Expo Jest tests, TypeScript, ESLint, and Android and iOS JavaScript bundle exports passed.
- Chrome at a 412-pixel-wide mobile viewport signed in through DummyJSON, opened a live Open Library work from a direct browser URL after login, and rendered the live Home catalogue. It saved a favourite, restored it and dark mode after reloading and signing back in, removed the favourite, and displayed invalid-ID feedback.
- With Web Share unavailable in the Chrome test session, the browser copied the title and correct `readlist://book/OL82563W` link to the clipboard. The sharing screenshot records that browser action.
- Expo configuration introspection included the `readlist` URL scheme in the Android intent filter and iOS URL types.
- Native share, operating-system link delivery, SecureStore restart, and screen-reader use remain pending. The local offline Android build could not resolve Gradle's Foojay toolchain plugin, and the existing emulator reported insufficient disk space on its system drive.
