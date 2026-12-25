# GarageFin website

GitHub Pages serves these files from the main branch with no build step.

- [Homepage](https://shimal.github.io/garagefin-site/)
- [What’s new](https://shimal.github.io/garagefin-site/#whats-new)
- [Privacy policy](https://shimal.github.io/garagefin-site/privacy/)
- [Support](https://shimal.github.io/garagefin-site/support/)
- [Request account deletion](https://shimal.github.io/garagefin-site/delete-account/)
- [Localization feedback](https://shimal.github.io/garagefin-site/support/localization/)

Edit the English HTML fallback and the matching strings in `assets/copy.js` together. Keep the same keys in all nine locales. Arabic uses right-to-left layout. Language selection is stored locally when available.

To preview, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and visit http://127.0.0.1:8000/. Check the deletion email link, support form and language selector on narrow and wide screens. Verify the public policy date and retention disclosures whenever account storage or providers change.

The site has no backend, analytics or external runtime dependencies. Email links create drafts. The localization form can also open the device share sheet. Neither action automatically sends data or deletes an account. Verify account ownership independently before acting on deletion requests. Never request codes, passwords or tokens by email.
