# RiMX UI

React components that you copy into your own project and change as you like. Built with TypeScript, Tailwind CSS and Framer Motion.

**Docs and live examples:** https://rimxui.vercel.app

## Add a component

Set up your project with the [installation guide](https://rimxui.vercel.app/docs/installation), then run:

```bash
npx shadcn@latest add https://rimxui.vercel.app/registry/button.json
```

The code is copied into your `src/components` folder, and you can use it right away:

```tsx
import Button from "@/components/ui/Button";

function App() {
  return <Button label="Sign in" />;
}
```

There are 24 components. Each one has a page in the [docs](https://rimxui.vercel.app/docs/components) with examples and its install command.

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
- [Kartik Dhawan](https://github.com/kartik-dhawan-dev): Typography, Layout, List, Countdown
- [Vansh Singh Sura](https://github.com/Vansh-2962): Card, installation guide
- [Abhishek Sajwan](https://github.com/abhisheksajwan07): Accordion, Chip, OTP input, Morphed button, Skeleton, Theme toggle, Chat notification
- [Vinay Rajput](https://github.com/vinayrajput05): Button
- [Md Arshad](https://github.com/mdArshad10): Input, Textarea, Label, Select, Checkbox, Radio button, Switch
- [Rohit Rana](https://github.com/rohittrana): Navbar, Sidebar, Breadcrumbs, Pagination
- [Pawan Prajapat](https://github.com/Pawan-Prajapat): Modal, Toast
