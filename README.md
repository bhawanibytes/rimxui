# RiMX UI

React components that you copy into your own project and change as you like, with a prompt box, streaming answers and sources for AI apps. Built with TypeScript and Tailwind CSS 4.

**Docs and live examples:** https://rimx.bhawanibytes.space

## Add a component

Your project needs Tailwind CSS 4 and shadcn. [Get started](https://rimx.bhawanibytes.space/docs) shows the setup for new and existing projects. Then run:

```bash
npx shadcn@latest add https://rimx.bhawanibytes.space/registry/button.json
```

The file is copied into your project, and you can use it right away:

```tsx
import { Button } from "@/components/ui/button";

export default function App() {
  return <Button>Sign in</Button>;
}
```

There are 24 components. Each one has a page in the [docs](https://rimx.bhawanibytes.space/docs/components) with examples and its install command.

## Work on the project

```bash
git clone https://github.com/bhawanibytes/rimxui.git
cd rimxui
pnpm install
pnpm dev
```

`registry.json` lists the components people can install. `pnpm install` creates the install files from it. After you change a component, run `pnpm registry:build` to update them.

## Team

Who built what in the first version:

- [Bhawani Singh](https://github.com/bhawanibytes): docs site, install commands, CLI tabs
- [Kartik Dhawan](https://github.com/kartik-dhawan-dev): docs layout, theme, Typography, Layout, List
- [Abhishek Sajwan](https://github.com/abhisheksajwan07): Accordion, Chip, OTP input, Morphed button, Skeleton, Theme toggle, Chat notification, Countdown
- [Vansh Singh Sura](https://github.com/Vansh-2962): home page, installation guide, Card
- [Md Arshad](https://github.com/mdArshad10): Input, Textarea, Label, Select, Checkbox, Radio button, Switch, first install files
- [Rohit Rana](https://github.com/rohittrana): Navbar, Sidebar, Breadcrumbs, Pagination
- [Pawan Prajapat](https://github.com/Pawan-Prajapat): Modal, Toast
- [Vinay Rajput](https://github.com/vinayrajput05): Button
