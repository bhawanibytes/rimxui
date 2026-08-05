import { Gallery } from "@/site/Gallery";
import { componentGroups, components } from "@/site/pages";
import { useMeta } from "@/site/useMeta";

export default function AllComponentsPage() {
  useMeta(
    "All components",
    `${components.length} React components made with Tailwind CSS: forms, dialogs, AI chat and more, each with a live example.`,
  );

  return (
    <>
      <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.045em]">
        All components
      </h1>
      <p className="mt-2 max-w-[38em] text-lg text-muted-foreground">
        {components.length} components. Each one is a single file you can read
        in a few minutes.
      </p>
      {componentGroups.map((group) => (
        <section key={group.title}>
          <h2 className="mt-11 mb-4 text-xl font-semibold tracking-tight">
            {group.title}
          </h2>
          <Gallery pages={group.pages} />
        </section>
      ))}
    </>
  );
}
