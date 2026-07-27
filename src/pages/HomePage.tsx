import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { Check, Copy } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/routes/routes";
import { Code } from "@/site/Code";
import { Gallery } from "@/site/Gallery";
import { components } from "@/site/pages";
import { themes, usePreviewTheme } from "@/site/themes";
import { useCopy } from "@/site/useCopy";
import { Team } from "./Team";
import { Wall } from "./Wall";

const command =
  "npx shadcn@latest add https://rimxui.vercel.app/registry/button.json";

export default function HomePage() {
  const { copied, copy } = useCopy();
  const Icon = copied ? Check : Copy;

  return (
    <main id="content" tabIndex={-1} className="outline-hidden">
      <section className="mx-auto max-w-[900px] px-4 pt-13 pb-9 text-center md:px-6 md:pt-16.5 [@media(min-width:768px)_and_(max-height:780px)]:pt-8.5 [@media(min-width:768px)_and_(max-height:780px)]:pb-5.5">
        <h1 className="text-[clamp(42px,7vw,80px)] leading-none font-semibold tracking-[-0.05em] text-balance [@media(min-width:768px)_and_(max-height:780px)]:text-[62px]">
          React components, ready to remix
        </h1>
        <p className="mx-auto mt-5 max-w-[35em] text-lg text-balance text-muted-foreground md:text-xl [@media(min-width:768px)_and_(max-height:780px)]:mt-3.5 [@media(min-width:768px)_and_(max-height:780px)]:text-lg">
          Forms, dialogs and AI chat. One command copies the code into your
          project, and it takes on your colours.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5 [@media(min-width:768px)_and_(max-height:780px)]:mt-5">
          <Link
            to={ROUTES.docs}
            className="flex h-11.5 items-center rounded-xl bg-foreground px-5 font-semibold text-background hover:opacity-90"
          >
            Get started
          </Link>
          <button
            type="button"
            onClick={() => copy(command)}
            aria-label={copied ? "Copied" : "Copy the command for the Button"}
            className="flex h-11.5 max-w-full items-center gap-3 rounded-xl border px-4 font-mono text-[13.5px] font-medium hover:bg-sunk"
          >
            <span className="truncate">npx shadcn add …/button.json</span>
            <Icon className="size-4 shrink-0 text-muted-foreground" />
          </button>
        </div>
      </section>
      <section className="relative">
        <h2 className="sr-only">Components in use</h2>
        <ThemeDock />
        <Wall />
      </section>
      <HomeSection
        title="The code is yours"
        text="No package to update and no styles to fight. You get one readable file, in your project, with your colour names."
      >
        <div className="grid gap-3.5 md:grid-cols-2">
          <Pane title="Add it">
            <pre className="font-mono text-[13px] leading-[1.7]">
              {terminal}
            </pre>
          </Pane>
          <Pane title="Use it like a normal button">
            <Code>{usage}</Code>
          </Pane>
        </div>
      </HomeSection>
      <HomeSection
        title={`All ${components.length} components`}
        text="Every one works with the keyboard, on phones, and in light and dark."
      >
        <Gallery pages={components} />
      </HomeSection>
      <HomeSection
        id="team"
        title="Built by eight people"
        text="RiMX UI started as a team project. This is who built what in the first version."
      >
        <Team />
      </HomeSection>
    </main>
  );
}

/** Changes the theme of the whole wall, in a circle from the button. */
function ThemeDock() {
  const { theme, choose } = usePreviewTheme();

  function remix(id: string, button: HTMLElement) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return choose(id);

    const box = button.getBoundingClientRect();
    const at = `${box.x + box.width / 2}px ${box.y + box.height / 2}px`;
    const change = document.startViewTransition(() =>
      flushSync(() => choose(id)),
    );
    change.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${at})`, `circle(150vmax at ${at})`] },
          {
            duration: 700,
            easing: "cubic-bezier(.4,0,.1,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {}); // a second click ends the first change
  }

  return (
    <div
      role="group"
      aria-label="Theme"
      className="sticky top-[70px] z-10 mx-auto mb-5 flex w-max max-w-[calc(100%-28px)] gap-1 rounded-[18px] border bg-popover/85 p-1.5 shadow-[0_14px_40px_-10px_#0006] backdrop-blur-lg"
    >
      {themes.map(({ id, name, look }) => (
        <button
          key={id}
          type="button"
          aria-pressed={theme === id}
          onClick={(event) => remix(id, event.currentTarget)}
          className="flex h-9.5 items-center gap-2 rounded-xl pr-3 pl-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-foreground/8 aria-pressed:text-foreground md:gap-2.5 md:pr-3.5"
        >
          <span className={`size-5 inset-ring inset-ring-white/20 ${look}`} />
          {name}
        </button>
      ))}
    </div>
  );
}

function HomeSection({
  id,
  title,
  text,
  children,
}: {
  id?: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-[1240px] px-4 pt-20 md:px-6 md:pt-26"
    >
      <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.05] font-semibold tracking-[-0.04em]">
        {title}
      </h2>
      <p className="mt-3 mb-8.5 max-w-[36em] text-lg text-muted-foreground">
        {text}
      </p>
      {children}
    </section>
  );
}

function Pane({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 overflow-x-auto rounded-[18px] bg-sunk p-5.5">
      <h3 className="mb-3 font-semibold">{title}</h3>
      {children}
    </div>
  );
}

const terminal = `$ npx shadcn@latest add \\
  https://rimxui.vercel.app/registry/button.json

✔ Created 1 file:
  - src/components/ui/button.tsx`;

const usage = `import { Button } from "@/components/ui/button";

<Button onClick={save} className="w-full">
  Save changes
</Button>`;
