# Design

**The idea: a quiet page where the components are the show.** The site is black or white. Colour only comes from the components, and visitors can change it with one click.

## Rules

- **Show real screens.** Components appear in small, believable pieces of an app, such as a sign-up form or a chat, never as loose controls.
- **One family.** One main colour, one set of greys, one corner size with fixed steps, one icon style.
- **Light and dark are equal.** Both are designed, neither is just inverted.
- **Readable.** Text contrast of at least 4.5 to 1.
- **Motion shows what changed.** The panels rise once when the home page opens, new messages rise into place, and a theme change spreads from the button. Nothing else moves by itself, and nothing moves for people who ask for less motion.
- **Everything answers.** What can be clicked reacts to the mouse, gives in a little when pressed, and changes softly (150 to 300 ms). The copy sign turns into a tick.
- **Honest text.** Short and plain. No invented reviews, numbers or claims.

## Site

| What                  | Light     | Dark      |
| --------------------- | --------- | --------- |
| Page                  | `#ffffff` | `#000000` |
| Tiles, code, examples | `#f6f6f7` | `#0b0b0d` |
| Text                  | `#101013` | `#f5f5f7` |
| Quiet text            | `#62626b` | `#a0a0ab` |

- Type: Instrument Sans, code in Geist Mono. Large headings are semibold with tight letter spacing.
- Corners: 18px for tiles, 12px for large buttons, 10px for small ones.
- The main button of the site is black or white. The "i" in the logo has the colour of the chosen theme.

## Themes

The four themes on the home page. They change the components, not the site. The values of Iris are in `src/index.css` for this site, and in `registry.json` (item `theme`) for everyone who installs it. Change both together.

| Theme          | Main colour, light | Main colour, dark | Corners | Font            |
| -------------- | ------------------ | ----------------- | ------- | --------------- |
| Iris (default) | `#5a48e0`          | `#9486ff`         | 10px    | Instrument Sans |
| Mono           | `#141416`          | `#f2f2f4`         | 7px     | Geist           |
| Coral          | `#cf3b25`          | `#ff8370`         | 18px    | Figtree         |
| Moss           | `#1b7447`          | `#6be3a2`         | 2px     | JetBrains Mono  |

## Home page

1. Headline, one sentence, "Get started" and the install command
2. The four themes
3. A wall of small app screens that work
4. "The code is yours": the command and how to use the result
5. All components, with the AI ones first
6. The team: photo, name, link to GitHub, and what each person built in version 1

## Component page

**Everything needed to start is on the first screen.** The rest follows from top to bottom:

1. Name, one sentence that says when to use it, "Copy for AI" and "Source"
2. Install command
3. The live component with its options, and the code that changes with them. A second tab shows the file people get
4. Choosing: right and wrong next to each other, when there is a real choice to make
5. Examples: common jobs, each with its code beside it
6. Options as a table: name, type, what it does, default
7. Keyboard and screen readers
8. Who built the first version, then previous and next

No lists of "best practices" that repeat the obvious.

## Guides

- **Get started:** three steps, the files in the project afterwards, and help for common errors
- **Theming:** choose a colour, corners and a font, and copy the CSS
- **All components**

## Finding things

- Menu on the left, "On this page" on the right
- Ctrl + K searches all pages. On phones, the bar under the header opens the same search
