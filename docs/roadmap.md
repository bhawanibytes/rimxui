# Roadmap: version 2

**Goal:** a small set of components that look like one family, work with the keyboard and on phones, and install with one command.

**Done means:** every box below is ticked, "Known problems" in the [status](status.md) is empty, and the new site is live.

The site must build after every step. Until step 4 is finished, old and new components may look different next to each other.

## 1. Choose the look

- [x] Design samples: home page, docs pages, light and dark, phone and laptop
- [x] Pick one and write it down in [design.md](design.md)

## 2. Foundation

- [x] One package manager: pnpm
- [x] Remove unused files
- [x] Tailwind 4, with the old theme in CSS. `tailwind.config.js` is gone
- [x] The new theme as CSS variables, and as an installable item (`theme`)
- [x] Components import only what every shadcn project has (`@/lib/utils`)

## 3. Docs site

- [x] New layout: header, sidebar, menu on phones
- [x] New component page, with "On this page". Button is the first one
- [x] Search with Ctrl + K
- [x] Live options that change the code, and the file people get
- [x] "Copy for AI" on every new page
- [x] Each example is one file, used for both the preview and the code
- [x] Load each page only when it is opened, and colour only the languages we use
- [x] A title for each page, and a "Page not found" page

## 4. Components

Rebuilt by the rules in [components.md](components.md), one group per commit, each with its docs page:

- [ ] Forms, part 1: button, input, textarea, label
- [ ] Forms, part 2: checkbox, radio, switch, select, OTP input
- [ ] Content: card, accordion, chip, skeleton, breadcrumbs, pagination, CLI tabs
- [ ] Overlays and motion: modal, toast, morphed button, theme toggle
- [ ] Remove the components that don't stay

## 5. Components for AI apps

- [ ] Prompt box: grows with the text, Enter sends, Stop while an answer is running
- [ ] Chat message: user and assistant, with copy
- [ ] Streaming answer: text that appears as it arrives, without jumping
- [ ] Source list: numbered sources that belong to an answer

## 6. Home page and guide

- [ ] Home page with the wall of app screens and the four themes
- [ ] Team section, and a credit on each component page
- [ ] "Get started" guide: two commands instead of seven steps
- [ ] "Theming" guide with the theme builder
- [ ] README for version 2

## 7. Release

- [ ] All components installed into an empty project, which then builds
- [ ] Every page checked: light, dark, phone, laptop, keyboard
- [ ] Vercel "Root Directory" set to the root folder
- [ ] Push, then check the live site

## Later

Not part of version 2:

- Automated tests
- More components: date picker, table, command menu
- ESLint warnings that don't affect anyone
