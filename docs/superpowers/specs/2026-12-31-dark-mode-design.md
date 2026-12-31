# Dark mode: design

Status: approved 2026-12-31

**Intent:** Make the tracker comfortable on long or overnight duty shifts (our reading of the why).

**Goals**
- Dark theme on every screen: login, password reset, dashboard, all modals, date/time pickers.
- Sun/moon switch beside the notification bell, and on the login and password reset pages.
- Until someone uses the switch, follow the computer's setting, including live changes.
- Remember an explicit choice per browser. No white flash on load.
- Status colours keep their meaning: deep tinted backgrounds, brighter text.
- Charcoal, not pure black; off-white text; black buttons turn light.

**Non-goals:** syncing the choice between computers; redesigning anything.

**Anti-goal:** any visible change to light mode.

**Approaches**
1. *Define the dark colours once by overriding the Tailwind colour variables (picked).* Small change, and new screens mostly inherit it. Trade-off: spots where one colour plays two roles (white panel / white text) need individual care.
2. *Add a `dark:` class to every element.* Precise, but hundreds of edits and easy to miss in new screens.
3. *Invert the page with a CSS filter.* Tiny, but muddles the status colours, so it was ruled out.
