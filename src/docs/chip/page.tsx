import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import source from "@/components/ui/chip.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import FilterExample from "./filter";
import filterCode from "./filter.tsx?raw";
import RemoveExample from "./remove";
import removeCode from "./remove.tsx?raw";

export default function ChipPage() {
  return (
    <DocPage
      title="Chip"
      lead="A small label, or a filter that can be switched on."
      name="chip"
      author={{ name: "Abhishek Sajwan", github: "abhisheksajwan07" }}
    >
      <Playground
        options={{ variant: ["default", "primary", "outline", "destructive"] }}
        render={(props) => <Chip {...props}>Invoices</Chip>}
        usage={(props) => `import { Chip } from "@/components/ui/chip";

<Chip${props}>Invoices</Chip>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="A chip says what something is. It is one or two words long."
      >
        <Choice
          good={
            <>
              <Chip>Paid</Chip>
              <Chip variant="destructive">Late</Chip>
            </>
          }
          goodText="Short, so many fit in a row"
          bad={<Chip>This invoice was paid on time</Chip>}
          badText="A whole sentence is text, not a chip"
        />
        <Choice
          good={<Button size="sm">Download</Button>}
          goodText="An action is a Button"
          bad={<Chip variant="primary">Download</Chip>}
          badText="Nobody expects to press this"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Filters"
          text="A real button with the look of a chip. Chosen ones are filled."
          code={filterCode}
        >
          <FilterExample />
        </Example>
        <Example
          title="Remove one"
          text="Each cross has a name, such as “Remove Design”."
          code={removeCode}
        >
          <RemoveExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <span> does. For buttons and links, use chipVariants."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="variant"
            type='"default" | "primary" | "outline" | "destructive"'
            text="The look"
            initial='"default"'
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="A chip is only text. When it does something, make it a button."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next filter</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Switches the filter on or off</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Never use only the colour to say something. “Late” works in black and
          white too.
        </p>
      </Section>
    </DocPage>
  );
}
