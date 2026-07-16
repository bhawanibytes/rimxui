import { Skeleton } from "@/components/ui/skeleton";
import source from "@/components/ui/skeleton.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Option, Table } from "@/site/Table";
import ListExample from "./list";
import listCode from "./list.tsx?raw";
import TextExample from "./text";
import textCode from "./text.tsx?raw";

export default function SkeletonPage() {
  return (
    <DocPage
      title="Skeleton"
      lead="Shows the shape of what is loading."
      name="skeleton"
      author={{ name: "Abhishek Sajwan", github: "abhisheksajwan07" }}
    >
      <Playground
        options={{}}
        render={() => (
          <div className="flex w-full max-w-60 items-center gap-3">
            <Skeleton className="size-11 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="w-2/5" />
              <Skeleton />
            </div>
          </div>
        )}
        usage={() => `import { Skeleton } from "@/components/ui/skeleton";

<div className="flex items-center gap-3">
  <Skeleton className="size-11 rounded-full" />
  <div className="grid flex-1 gap-2">
    <Skeleton className="w-2/5" />
    <Skeleton />
  </div>
</div>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="The page should not jump when the real content arrives."
      >
        <Choice
          good={
            <div className="grid w-full max-w-48 gap-2.5">
              <Skeleton className="w-2/5" />
              <Skeleton />
              <Skeleton className="w-3/4" />
            </div>
          }
          goodText="Looks like the text that will come"
          bad={<Skeleton className="h-20 w-full max-w-48" />}
          badText="A grey block says nothing"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="A list"
          text="Round pictures and names, in the same size as later."
          code={listCode}
        >
          <ListExample />
        </Example>
        <Example
          title="A heading and text"
          text="The last line is shorter, like in real text."
          code={textCode}
        >
          <TextExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal <div> does."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="className"
            type="string"
            text="Size and shape, for example “size-10 rounded-full”"
            initial="h-4"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Screen readers skip it, so tell people in words that something is loading."
      >
        <p className="text-muted-foreground">
          Put “Loading files” in an element with{" "}
          <code className="text-sm text-foreground">role="status"</code>, as in
          the first example. For people who turned off motion, it stays still.
        </p>
      </Section>
    </DocPage>
  );
}
