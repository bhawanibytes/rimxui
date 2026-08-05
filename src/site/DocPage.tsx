import type { ReactNode } from "react";
import { CodeXml } from "lucide-react";
import { CopyForAI } from "./CopyForAI";
import { InstallCommand } from "./Command";
import { OnThisPage } from "./OnThisPage";
import { useMeta } from "./useMeta";

type DocPageProps = {
  title: string;
  lead: string;
  /** Name in registry.json, which is also the file name. Guides have none. */
  name?: string;
  /** Who built the first version. */
  author?: { name: string; github: string };
  children: ReactNode;
};

/** The page of one component, or a guide. */
export function DocPage({ title, lead, name, author, children }: DocPageProps) {
  useMeta(
    name ? `${title} React component` : title,
    name ? `${title} for React and Tailwind CSS. ${lead}` : lead,
  );

  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_148px]">
      <article className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.045em]">
            {title}
          </h1>
          <div className="flex gap-1.5">
            <CopyForAI />{" "}
            {name && (
              <a
                href={`https://github.com/bhawanibytes/rimxui/blob/main/src/components/ui/${name}.tsx`}
                className="flex h-8.5 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium hover:bg-sunk"
              >
                <CodeXml className="size-4" />
                Source
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 max-w-[38em] text-lg text-muted-foreground">
          {lead}
        </p>
        {name && <InstallCommand name={name} />}
        {children}
        {author && (
          <p data-skip className="mt-13 text-[15px] text-muted-foreground">
            First version by{" "}
            <a
              href={`https://github.com/${author.github}`}
              className="font-medium text-foreground underline decoration-border underline-offset-3 hover:decoration-foreground"
            >
              {author.name}
            </a>
          </p>
        )}
      </article>
      <OnThisPage />
    </div>
  );
}

export function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2
        id={title.toLowerCase().replace(/ /g, "-")}
        className="mt-14 text-2xl font-semibold tracking-tight"
      >
        {title}
      </h2>
      <p className="mt-1.5 mb-[18px] max-w-[42em] text-muted-foreground">
        {intro}
      </p>
      {children}
    </section>
  );
}
