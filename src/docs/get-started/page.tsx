import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ROUTES } from "@/routes/routes";
import { CodeBlock } from "@/site/CodeBlock";
import { Command, InstallCommand } from "@/site/Command";
import { DocPage, Section } from "@/site/DocPage";
import { Table } from "@/site/Table";

const setups = {
  "New with Vite": "init -t vite -d -n my-app",
  "New with Next.js": "init -t next -d -n my-app",
  "I have a project": "init -d",
};
type Setup = keyof typeof setups;

export default function GetStartedPage() {
  const [setup, setSetup] = useState<Setup>("New with Vite");
  const isNew = setup !== "I have a project";

  return (
    <DocPage
      title="Get started"
      lead="From an empty folder to a working button in three steps."
    >
      <div className="mt-8">
        <Step number={1} title="Set up your project">
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {(Object.keys(setups) as Setup[]).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={setup === name}
                onClick={() => setSetup(name)}
                className="rounded-[10px] border px-3 py-1.5 text-[14.5px] font-medium text-muted-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground"
              >
                {name}
              </button>
            ))}
          </div>
          <Command>{setups[setup]}</Command>
          <p className="mt-3 text-muted-foreground">
            {isNew
              ? "It makes the folder my-app, with Tailwind 4 and everything else you need. Continue inside that folder."
              : "Your project needs Tailwind 4 and the short path @/, and the command says if one is missing. Do you use shadcn already? Then skip this step."}
          </p>
        </Step>
        <Step number={2} title="Add a component">
          <p className="text-muted-foreground">
            The file is copied into your project, so you can change it. If you
            are asked about replacing button.tsx, answer y: the setup has put
            the button of shadcn there.
          </p>
          <InstallCommand name="button" />
        </Step>
        <Step number={3} title="Use it">
          <p className="text-muted-foreground">
            {setup === "New with Next.js"
              ? "Put this into app/page.tsx"
              : "Put this into src/App.tsx"}
            {isNew
              ? ", and start the project with npm run dev."
              : ", or into any other component."}
          </p>
          <CodeBlock>
            {(setup === "New with Next.js" ? '"use client";\n\n' : "") + useIt}
          </CodeBlock>
        </Step>
      </div>
      <Section
        title="What is in your project now"
        intro="These are the files that matter, and all of them are yours to change."
      >
        <Table head={["File", "What it is"]}>
          <File name="components/ui/button.tsx">The button itself</File>
          <File name="lib/utils.ts">
            Joins class names. Every component uses it
          </File>
          <File name="index.css or globals.css">
            Your colours, for light and dark
          </File>
        </Table>
      </Section>
      <Section
        title="Shorter commands"
        intro="Give the address a short name once per project. It is saved in components.json."
      >
        <Command>{`registry add "@rimx=https://rimx.bhawanibytes.space/registry/{name}.json"`}</Command>
        <p className="mt-5 text-muted-foreground">
          From then on, the name is enough, also for several at once:
        </p>
        <Command>add @rimx/input @rimx/modal @rimx/toast</Command>
      </Section>
      <Section
        title="Want our look too?"
        intro="Components take on the colours your project has. This replaces them with ours."
      >
        <InstallCommand name="theme" />
        <p className="mt-3 text-muted-foreground">
          Or{" "}
          <Link
            to={ROUTES.theming}
            className="text-foreground underline decoration-foreground/40 underline-offset-3 hover:decoration-foreground"
          >
            make your own theme
          </Link>
          .
        </p>
      </Section>
      <Section
        title="If something doesn't work"
        intro="The questions that come up most."
      >
        <Accordion>
          <Help question="No Tailwind CSS configuration found">
            <p>
              Install Tailwind 4 first, by its guide for your framework. Your
              CSS file then contains this line:
            </p>
            <CodeBlock>{'@import "tailwindcss";'}</CodeBlock>
          </Help>
          <Help question="No valid path aliases, or “Cannot find module @/components…”">
            <p>
              Your project doesn't know the short path @/. Add it to
              tsconfig.json. With Vite, add it to tsconfig.app.json too:
            </p>
            <CodeBlock>{tsconfig}</CodeBlock>
            <p className="mt-3.5">Vite also needs it in vite.config.ts:</p>
            <CodeBlock>{viteConfig}</CodeBlock>
          </Help>
          <Help question="The button has no colours">
            <p>
              Check the version of tailwindcss in package.json. RiMX UI needs
              version 4.
            </p>
          </Help>
          <Help question="Can I update a component later?">
            <p>
              Run the same command again. It asks before it replaces your file,
              so commit your own changes first.
            </p>
          </Help>
        </Accordion>
      </Section>
    </DocPage>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="relative pb-9 pl-11 not-last:after:absolute not-last:after:top-10 not-last:after:bottom-2 not-last:after:left-4 not-last:after:w-px not-last:after:bg-border md:pl-13">
      <span
        aria-hidden
        className="absolute -top-0.5 left-0 grid size-8 place-items-center rounded-[10px] border bg-sunk text-[15px] font-semibold"
      >
        {number}
      </span>
      <h2
        id={title.toLowerCase().replace(/ /g, "-")}
        className="mb-1 text-xl font-semibold tracking-tight"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function File({ name, children }: { name: string; children: ReactNode }) {
  return (
    <tr>
      <td>
        <code className="text-[13px]">{name}</code>
      </td>
      <td className="text-muted-foreground">{children}</td>
    </tr>
  );
}

function Help({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  return (
    <AccordionItem name="help">
      <AccordionTrigger className="text-base">{question}</AccordionTrigger>
      <AccordionContent className="text-base">{children}</AccordionContent>
    </AccordionItem>
  );
}

const useIt = `import { Button } from "@/components/ui/button";

export default function App() {
  return <Button onClick={() => alert("It works")}>Click me</Button>;
}`;

const tsconfig = `"compilerOptions": {
  "paths": { "@/*": ["./src/*"] }
}`;

const viteConfig = `import path from "path";

export default defineConfig({
  // …
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});`;
