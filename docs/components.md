# Components

## Rules

Every component:

1. **Looks right without setup.** It only uses the standard shadcn colour names (`background`, `foreground`, `primary`, `muted`, `border`, `ring`, ...), so it fits the colours a project already has. No fixed colours like `blue-600`.
2. **Behaves like the HTML element it replaces.** It accepts all its attributes, `className`, `ref` and `children`. No own names for things HTML already has.
3. **Uses the browser first:** `<dialog>`, `<details>`, `<select>`, real checkboxes. A package only when the browser can't do it.
4. **Works with the keyboard and a screen reader.** Visible focus, a label for every control.
5. **Fits a 320 px wide screen.**
6. **Respects "reduce motion".** Motion shows what changed, never decoration.
7. **Is one file** that a person can read in a few minutes. The same words everywhere: `variant` for the look, `size` for the size.

## Using one

```bash
npx shadcn@latest add https://rimxui.vercel.app/registry/button.json
```

This needs a project where `npx shadcn@latest init` was run once. The RiMX look is optional and installs the same way, with `theme.json`. It replaces the colours of the project.

## Adding a page

1. `src/docs/<name>/page.tsx`: the page, made from the parts in `src/site/`. Copy Button's page to start.
2. One file per example next to it. The page shows the file and its code (`?raw`), so they can't differ.
3. Add the page to `src/routes/` and `src/site/pages.ts`.

## List

"Today" is version 1. A component is "done" when it follows all rules and its docs page is new.

| Component                | Version 2                           | State   |
| ------------------------ | ----------------------------------- | ------- |
| Button                   | keep                                | done    |
| Input                    | keep                                | done    |
| Textarea                 | keep                                | done    |
| Label                    | keep                                | done    |
| Checkbox                 | keep                                | planned |
| Radio button             | keep                                | planned |
| Toggle                   | becomes Switch                      | planned |
| Select                   | keep                                | planned |
| OTP input                | keep                                | planned |
| Card                     | keep                                | planned |
| Accordion                | keep                                | planned |
| Chips                    | keep, named Chip                    | planned |
| Skeleton                 | keep                                | planned |
| Breadcrumps              | keep, spelled Breadcrumbs           | planned |
| Pagination               | keep                                | planned |
| CLI tabs                 | keep                                | planned |
| Modal                    | keep                                | planned |
| Toast                    | keep, takes over Chat notification  | planned |
| Morphed button           | keep                                | planned |
| Dark mode                | keep, named Theme toggle            | planned |
| Prompt box               | new                                 | planned |
| Chat message             | new                                 | planned |
| Streaming answer         | new                                 | planned |
| Source list              | new                                 | planned |
| Layout, List, Typography | remove: Tailwind classes do this    | today   |
| Navbar, Sidebar          | remove: every project needs its own | today   |
| Countdown                | remove: rarely needed               | today   |
| Chat notification        | remove: part of Toast               | today   |

20 stay and 4 are new, so version 2 has 24.
