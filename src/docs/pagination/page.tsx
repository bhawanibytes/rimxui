import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";
import source from "@/components/ui/pagination.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import ListExample from "./list";
import listCode from "./list.tsx?raw";

export default function PaginationPage() {
  return (
    <DocPage
      title="Pagination"
      lead="Splits a long list into pages."
      name="pagination"
      author={{ name: "Rohit Rana", github: "rohittrana" }}
    >
      <Playground
        options={{}}
        render={() => <PagesDemo />}
        usage={() => `import { Pagination } from "@/components/ui/pagination";

const [page, setPage] = useState(5);

<Pagination page={page} pages={12} onPageChange={setPage} />`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="Good for lists where people look for one thing and come back to it."
      >
        <Choice
          good={<Pagination page={5} pages={12} onPageChange={() => {}} />}
          goodText="The ends and the neighbours are enough"
          bad={
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              {Array.from({ length: 24 }, (_, index) => (
                <span key={index}>{index + 1}</span>
              ))}
            </div>
          }
          badText="Nobody chooses between 24 numbers"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="A long list"
          text="The line above says how much there is."
          code={listCode}
        >
          <ListExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <nav> does."
      >
        <Table head={["Name", "What it does"]}>
          <Option
            name="page"
            type="number"
            text="The page people see now. The first one is 1"
          />
          <Option name="pages" type="number" text="How many pages there are" />
          <Option
            name="onPageChange"
            type="(page: number) => void"
            text="Gets the page someone chose"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Each button has a name, such as “Page 4”."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next button</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Opens the page</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Between the numbers, “…” stands for the pages that are left out.
        </p>
      </Section>
    </DocPage>
  );
}

function PagesDemo() {
  const [page, setPage] = useState(5);
  return <Pagination page={page} pages={12} onPageChange={setPage} />;
}
