# RiMX UI: guide for coding agents

RiMX UI is a collection of React components that people copy into their own project with one command, plus the site that shows them.
Read this file first, then the doc you need:

| Doc                                      | What it answers                                              |
| ---------------------------------------- | ------------------------------------------------------------ |
| [docs/status.md](docs/status.md)         | What works today, what is in progress, what is broken        |
| [docs/roadmap.md](docs/roadmap.md)       | The steps of version 2, in order, and what waits until later |
| [docs/components.md](docs/components.md) | The rules every component follows, and the state of each one |
| [docs/design.md](docs/design.md)         | Colours, type, motion and how a docs page looks              |
| [docs/decisions.md](docs/decisions.md)   | Why things are the way they are                              |
| [README.md](README.md)                   | What the project is and how to run it                        |

## Working method

Documentation comes first.

1. **Before a step:** read its entry in the roadmap. If something is unclear, settle it there before writing code.
2. **While building:** a choice between real alternatives gets an entry in `docs/decisions.md`.
3. **When done:** tick the step in the roadmap, and update `docs/status.md` and the table in `docs/components.md` in the same commit.

If the docs and the code disagree, the code is right. Fix the doc in the same commit.

Nothing outside the roadmap gets built. A new idea goes under "Later" in the roadmap.

## Layout

- `src/components/`: the components people install
- `src/components/showcase/`: the old introduction and overview. They go in step 6 of the roadmap
- `src/site/`: header, menus and layout of the docs. `pages.ts` lists all docs pages
- `src/docs/`: one folder per new component page, with its examples
- `src/pages/`: the home page
- `src/routes/`: the addresses of all pages
- `registry.json`: the list of components people can install
- `public/registry/`: install files, made from `registry.json` by `registry:build`. Never edit or commit them

## Checks before a commit

- Types, lint and build pass
- Every changed page: light and dark, 375 px and 1366 px wide, keyboard only
- A changed component installs into an empty project and builds there
