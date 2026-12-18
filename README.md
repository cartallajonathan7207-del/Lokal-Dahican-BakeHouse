# Dahican Bakehouse & Café (Project Lokal)

ITPE 122 final project. A website for a bakery, coffee and milk tea shop in Dahican, Mati City, Davao Oriental. Live site: **add your GitHub Pages link here and in the repo About field.**

## Activity 1: Subject, visitors, goals
- **Subject:** a family bakery and café near Dahican Beach.
- **Visitors:** locals, beach-goers, surfers and students looking for bread, coffee and milk tea.
- **Goals:** (1) browse and search the menu, (2) check if the shop is open now, (3) send an inquiry for orders.
- **DevTools task:** measured on a similar site in the Network tab. Requests: __ , transferred size: __ , largest file: __ (fill in after you measure).

## Activity 2: Site map
```
index.html (Home)
  pages/about.html
  pages/offerings.html (Menu)
  pages/gallery.html
  pages/contact.html
  pages/events.html (Events and FAQ, Pico CSS)
```

## Activity 3: HTML5 vs XHTML
HTML5 does not need to be well-formed XML, so tags like `<br>` and `<img>` need no closing slash and attributes can be unquoted. HTML5 uses a short doctype and adds semantic elements such as `header`, `nav`, `main` and `footer`. XHTML required lowercase, closed, properly nested tags and was served as XML, so one error could stop the page from rendering. HTML5 parsers are forgiving and recover from mistakes.

## Activity 4: Specificity log
`.site-nav a` (0,1,1) sets normal link style. `.site-nav a[aria-current="page"]` (0,2,1) also matches the current page link, and wins because its specificity is higher, so the current page link is bold with an accent underline.

## Activity 6: Repo publishing vs FTP
1. Publishing from a repo deploys automatically on every push and keeps version history. FTP uploads files by hand with no history.
2. GitHub Pages is Linux-hosted and case-sensitive, so `Images/Logo.PNG` and `images/logo.png` differ. With FTP, the rules depend on the host.

## Activity 7: Flexbox fix
The nav links wrapped under the logo on narrow screens. Fixed with `flex-wrap: wrap`, `gap` and a menu button on small screens.

## Activity 10: Breakpoints (mobile-first, min-width)
| Breakpoint | What changes | Why |
|---|---|---|
| 38rem | Cards go from 1 to 2 per row | Two cards fit side by side |
| 44rem | Nav becomes one row, media object goes side by side | Links fit in one row |
| 60rem | Cards 3 per row, Home becomes two columns | Enough width for three cards and the grid areas |

## Activity 11: CSS framework trial (Pico CSS, Events page)
- **Faster:** the FAQ accordion (`details`) and article styling worked with no extra CSS.
- **Harder:** Pico styles element selectors globally, so it clashed with our header and nav rules and needed `pico-theme.css` to match our tokens.
- **Weight:** about 10 KB gzipped from the CDN (check in the Network tab).
- **Decision:** keep it on the Events page only.
- Git: create the page on a branch named `framework-trial`, open a pull request and merge it.

## Activity 14: Debugging note
Write your own real bug here after you step through a function in the Sources panel (bug, cause, fix).

## Activity 16: Why client-side validation cannot protect a server
Anyone can disable JavaScript or send requests directly to a server without using the form, so browser checks can be skipped. The server must validate every request again. Client-side validation only helps honest users get quick feedback.

## Activity 17: Testing the states
- Loading: visible briefly while the page fetches.
- Error: open `pages/offerings.html?fail` (menu) or `index.html?fail` (weather).
- Empty: open `pages/offerings.html?empty`.
- Use Live Server locally, because `fetch` fails on `file://`.

## Activity 18: Audit
Record Lighthouse (mobile) scores for Home and Offerings before and after fixes, and W3C validator results, then copy them into your PDF documentation.

## AI tools used
Claude was used to draft the starter code for all pages, CSS and JavaScript. Our group reviewed and tested the code before committing.

## Photo credits
List where each photo in the images folder came from (own photo or source link).
