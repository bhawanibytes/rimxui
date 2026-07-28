# Decisions

Newest first. Each entry: what was decided, why, and what would change it.

## Only pnpm

The project had lock files of npm and Bun side by side, and they didn't match. Depending on the tool, people got different versions, and with the newer ones the build failed. Bubbly uses pnpm too.

`pnpm-workspace.yaml` doesn't let `esbuild` and `msw` run their own install scripts. The project works without them.

## A quiet site, and themes to switch

Three samples came first: a mixing desk in grey and orange, a plain white catalogue, and coloured tiles. None was right, because they showed loose controls in unusual colours. The chosen design shows small, real app screens on a black or white page.

Four themes change colour, corners and font of all components at once. This shows what the project is about, code that people can make their own, better than any text.

## Component pages start with everything you need

Other libraries have complete docs, but their pages are long and the useful parts are far apart. Here the install command, the live component, its options and its code come first. Details follow below.

## Version 2 is a redesign with a fixed scope

For a UI library, the look is the product, and version 1 looks like the work of several people. Fixing it page by page would keep the mix, so all components are rebuilt by the same rules.

A redesign can grow without end. Only what is in the [roadmap](roadmap.md) gets built, and new ideas go under "Later".

## Fewer components

There are many large libraries. A small set where each component is good is more useful than a long list. Six components go because Tailwind classes or a project's own code do the job better, and one becomes part of Toast.

## Components for AI apps

Most libraries have buttons and inputs. A prompt box, a streaming answer and a source list are harder to get right and are needed in every AI app. They give people a reason to look at RiMX UI.

## Standard shadcn colour names, theme optional

Tested in an empty project: after `npx shadcn@latest init`, one command installs a component, and it takes over the colours of that project. A second command installs our theme and replaces them.

With own colour names, every component would need our theme and wouldn't match the rest of the project.

## Button uses shadcn's names

`default`, `secondary`, `destructive` and `buttonVariants`, not names of our own. Many shadcn components, such as Dialog, import `button.tsx`. If someone replaces that file with ours, they should keep working. Card, Accordion and Skeleton follow the same rule.

## Input, Textarea and Label have no options of their own

Version 1 had `variant`, `size`, `error`, `required` and `resize`. HTML already has `aria-invalid` for errors, and `size` means something else on an input. The four looks were almost the same. `className` does the rest.

## OTP input is one field

One real input lies invisible over the boxes. Six inputs, like in version 1, need code for moving, deleting and pasting, phones can't fill in the code from an SMS, and screen readers read six fields.

## The browser before packages

Modal, accordion and select use `<dialog>`, `<details>` and `<select>`. The browser then handles focus, Escape and screen readers, and people get less code to maintain. The price: the open list of a select can't be styled in every browser.

If a component needs something the browser can't do, Radix UI is the first choice.

## Tailwind 4 only

New projects start with Tailwind 4, and it keeps the theme in CSS, so nobody has to copy a config. Supporting version 3 as well would mean testing everything twice.

## Same site, same tools

The site stays on Vite and React Router. A move to Next.js would cost days and wouldn't make any component better.

## Install files are generated

`public/registry` is made by `registry:build` after every install and isn't stored in Git. Stored copies could be older than the component itself.

## Toast is a function, not a hook

`toast("Saved")` works anywhere, also outside React, for example where requests are sent. `<Toaster />` shows the messages. Version 1 added its own React root to every page that imported it.

## No theme provider

The class `dark` on `<html>` is the only state. The browser remembers the choice, and no component needs to know it. Version 1 wrapped the whole app for one button.

## The AI components know no AI service

They take text and give text back, so they work with any service. The page of the prompt box shows the whole chat with the AI SDK, because most people use it.

## A streaming answer shows whole words

Answers arrive in uneven pieces. The component shows them at an even speed and waits until a word is complete, because half a word at the end of a line can jump to the next one.

## "Get started" only says what was tried

Every command of the guide was run: new projects with Vite and Next.js, and an existing Vite project. That showed two things the first draft had wrong: `shadcn init` doesn't add Tailwind to an existing project, and it brings its own `button.tsx`, so people are asked about replacing it. Run the commands again before a release, because shadcn changes often.

## A theme change spreads in a circle

`changeInCircle` in `theme-toggle.tsx` uses the View Transitions of the browser. The Theme toggle, the themes on the home page and the ones above each component share it. Older browsers change at once.

## Short names for the install command

shadcn can save the address of a library in `components.json`. After one setup command, `add @rimx/button` is enough. The component pages still show the full address, because it works without any setup.
