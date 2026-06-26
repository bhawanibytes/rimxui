# Status

**Stage:** version 1 is live at https://rimxui.vercel.app. Version 2, a full redesign, is being planned. The steps are in the [roadmap](roadmap.md).

## Works

- 27 components that install with one command
- A docs page for each, with live examples and code
- Light and dark mode on the site
- All pages fit on phones

## In progress

- Version 2: the design is chosen and written down in [design.md](design.md). Next is step 2, the foundation

## Known problems

Each one is solved by the roadmap step in the last column.

| Problem                                                                                                                     | Step |
| --------------------------------------------------------------------------------------------------------------------------- | ---- |
| Input, Textarea, Label, Select, Checkbox, Radio button, Toggle and Modal don't build after installing: they import `@utils` | 2    |
| Old components use colours like `primary-500`, which neither shadcn nor the new theme has                                   | 4    |
| Components use different blues, greys and corners                                                                           | 2, 4 |
| The site loads about 850 KB of code (compressed) at once. About 520 KB of it colours code examples in every language        | 3    |
| A wrong address shows a developer error page, and `/dump` is a leftover test page                                           | 3    |
| All pages have the same title in the browser tab                                                                            | 3    |
| Preview and code of an example are written twice and can differ                                                             | 3    |
| Inputs and navbars stay white in dark mode, the select is black                                                             | 4    |
| About a third of the components don't accept `className`                                                                    | 4    |
| `Button` takes `label` instead of normal content                                                                            | 4    |
| Toast and sidebar have no information for screen readers                                                                    | 4    |
| The modal ignores Escape, doesn't move the focus and isn't announced as a dialog                                            | 4    |
| The theme button on the home page is a button inside a button                                                               | 6    |
| The install guide still describes Tailwind 3                                                                                | 6    |
| 13 components have the same wrong description in `registry.json`                                                            | 4    |
| 32 ESLint errors, all unneeded backslashes                                                                                  | 3    |

## Doesn't exist

Automated tests, support for Tailwind 3 in version 2, a Figma file.
