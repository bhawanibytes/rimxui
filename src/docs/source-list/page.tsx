import { SourceList } from "@/components/ui/source-list";
import source from "@/components/ui/source-list.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import MoreExample from "./more";
import moreCode from "./more.tsx?raw";
import NumbersExample from "./numbers";
import numbersCode from "./numbers.tsx?raw";

export default function SourceListPage() {
  return (
    <DocPage
      title="Source list"
      lead="Shows where an answer comes from, so people can check it."
      name="source-list"
    >
      <Playground
        options={{}}
        render={() => (
          <SourceList
            className="w-full max-w-sm"
            sources={[
              {
                title: "Offer.pdf",
                detail: "page 2",
                href: "https://example.com/offer.pdf",
              },
              {
                title: "Email from Lena",
                detail: "28 Feb",
                href: "https://example.com/mail",
              },
            ]}
          />
        )}
        usage={() => `import { SourceList, SourceRef } from "@/components/ui/source-list";

<p>
  They deliver on 12 March.
  <SourceRef number={1} href="/files/offer.pdf" />
</p>
<SourceList
  sources={[
    { title: "Offer.pdf", detail: "page 2", href: "/files/offer.pdf" },
    { title: "Email from Lena", detail: "28 Feb", href: "/mail/118" },
  ]}
/>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="A source helps only when people can find the exact place."
      >
        <Choice
          good={
            <SourceList
              className="w-full"
              sources={[
                {
                  title: "Offer.pdf",
                  detail: "page 2",
                  href: "https://example.com/offer.pdf",
                },
              ]}
            />
          }
          goodText="The file and the page"
          bad={
            <SourceList
              className="w-full"
              sources={[
                { title: "Your documents", href: "https://example.com" },
              ]}
            />
          }
          badText="Nobody can check this"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Numbers in the text"
          text="Turns [1] from the AI into a small link."
          code={numbersCode}
        >
          <NumbersExample />
        </Example>
        <Example
          title="Many sources"
          text="Inside an Accordion, so the answer stays in view."
          code={moreCode}
        >
          <MoreExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="SourceList also takes everything a normal <ol> does, and SourceRef everything a normal <a> does."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="sources"
            type="{ title: string; href: string; detail?: string }[]"
            text="The list. The numbers come from the order"
          />
          <Option
            name="number"
            type="number"
            text="Only SourceRef: the number to show"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="The links are real links, and the small number is read as “Source 1”."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next source</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key>
            </td>
            <td>Opens it in a new tab, so the chat stays open</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
