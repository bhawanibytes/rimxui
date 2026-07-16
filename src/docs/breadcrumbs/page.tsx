import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import source from "@/components/ui/breadcrumbs.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import LongExample from "./long";
import longCode from "./long.tsx?raw";
import RouterExample from "./router";
import routerCode from "./router.tsx?raw";

export default function BreadcrumbsPage() {
  return (
    <DocPage
      title="Breadcrumbs"
      lead="Shows where a page is, and the way back up."
      name="breadcrumbs"
      author={{ name: "Rohit Rana", github: "rohittrana" }}
    >
      <Playground
        options={{}}
        render={() => (
          <Breadcrumbs>
            <a href="#examples">Files</a>
            <a href="#examples">Clients</a>
            <span aria-current="page">Posters</span>
          </Breadcrumbs>
        )}
        usage={() => `import { Breadcrumbs } from "@/components/ui/breadcrumbs";

<Breadcrumbs>
  <a href="/files">Files</a>
  <a href="/files/clients">Clients</a>
  <span aria-current="page">Posters</span>
</Breadcrumbs>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="They help from the third level on. A small site does not need them."
      >
        <Choice
          good={
            <Breadcrumbs>
              <a>Files</a>
              <a>Clients</a>
              <span aria-current="page">Posters</span>
            </Breadcrumbs>
          }
          goodText="The same names as on the pages"
          bad={
            <Breadcrumbs>
              <a>Home</a>
              <a>Back</a>
              <span aria-current="page">Details</span>
            </Breadcrumbs>
          }
          badText="These names could be anywhere"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="With a router"
          text="Every child is one part, so your own Link works too."
          code={routerCode}
        >
          <RouterExample />
        </Example>
        <Example
          title="A long path"
          text="The middle opens with a click."
          code={longCode}
        >
          <LongExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal <nav> does."
      >
        <Table head={["Name", "What it does"]}>
          <Option
            name="children"
            type="ReactNode"
            text="One element for each part. The lines between them are added"
          />
          <Option
            name="aria-current"
            type='"page"'
            text="On the last part. It is the page people are on"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Screen readers call it “Breadcrumbs” and read it as a list, without the lines."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next link</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
