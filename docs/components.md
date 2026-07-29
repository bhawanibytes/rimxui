# Components

## Rules

Every component:

1. **Looks right without setup.** It only uses the standard shadcn colour names (`background`, `foreground`, `primary`, `muted`, `border`, `ring`, ...), so it fits the colours a project already has. No fixed colours like `blue-600`.
2. **Behaves like the HTML element it replaces.** It accepts all its attributes, `className`, `ref` and `children`. No own names for things HTML already has.
3. **Uses the browser first:** `<dialog>`, `<details>`, `<select>`, real checkboxes. A package only when the browser can't do it.
4. **Works with the keyboard and a screen reader.** Visible focus, a label for every control.
5. **Fits a 320 px wide screen.**
6. **Respects "reduce motion".** Motion shows what changed, never decoration.
7. **Answers.** A hover style, `active:scale-*` for buttons, and a transition for both. Text stays readable while the mouse is over it, also when the element is chosen.
8. **Is one file** that a person can read in a few minutes. The same words everywhere: `variant` for the look, `size` for the size.

## Using one

```bash
npx shadcn@latest add https://rimx.bhawanibytes.space/registry/button.json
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
| Checkbox                 | keep                                | done    |
| Radio button             | keep                                | done    |
| Toggle                   | becomes Switch                      | done    |
| Select                   | keep                                | done    |
| OTP input                | keep                                | done    |
| Card                     | keep                                | done    |
| Accordion                | keep                                | done    |
| Chips                    | keep, named Chip                    | done    |
| Skeleton                 | keep                                | done    |
| Breadcrumps              | keep, spelled Breadcrumbs           | done    |
| Pagination               | keep                                | done    |
| CLI tabs                 | keep                                | done    |
| Modal                    | keep                                | done    |
| Toast                    | keep, takes over Chat notification  | done    |
| Morphed button           | keep                                | done    |
| Dark mode                | keep, named Theme toggle            | done    |
| Prompt box               | new                                 | done    |
| Chat message             | new                                 | done    |
| Streaming answer         | new                                 | done    |
| Source list              | new                                 | done    |
| Layout, List, Typography | remove: Tailwind classes do this    | removed |
| Navbar, Sidebar          | remove: every project needs its own | removed |
| Countdown                | remove: rarely needed               | removed |
| Chat notification        | remove: part of Toast               | removed |

20 stay and 4 are new, so version 2 has 24.
