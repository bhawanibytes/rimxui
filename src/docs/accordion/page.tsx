import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import source from "@/components/ui/accordion.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import AdvancedExample from "./advanced";
import advancedCode from "./advanced.tsx?raw";
import FaqExample from "./faq";
import faqCode from "./faq.tsx?raw";

export default function AccordionPage() {
  return (
    <DocPage
      title="Accordion"
      lead="Hides details until someone wants them."
      name="accordion"
      author={{ name: "Abhishek Sajwan", github: "abhisheksajwan07" }}
    >
      <Playground
        options={{}}
        render={() => (
          <Accordion className="max-w-72">
            <AccordionItem open>
              <AccordionTrigger>Who can see it?</AccordionTrigger>
              <AccordionContent>Only you, until you share it.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Can I export it?</AccordionTrigger>
              <AccordionContent>Yes, as a ZIP file.</AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
        usage={() => `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

<Accordion>
  <AccordionItem open>
    <AccordionTrigger>Who can see it?</AccordionTrigger>
    <AccordionContent>Only you, until you share it.</AccordionContent>
  </AccordionItem>
  <AccordionItem>
    <AccordionTrigger>Can I export it?</AccordionTrigger>
    <AccordionContent>Yes, as a ZIP file.</AccordionContent>
  </AccordionItem>
</Accordion>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="Many people never open it, so nothing important should be inside."
      >
        <Choice
          good={
            <Accordion className="max-w-52">
              <AccordionItem>
                <AccordionTrigger>Technical details</AccordionTrigger>
              </AccordionItem>
            </Accordion>
          }
          goodText="For things only some people need"
          bad={
            <Accordion className="max-w-52">
              <AccordionItem>
                <AccordionTrigger>What does it cost?</AccordionTrigger>
              </AccordionItem>
            </Accordion>
          }
          badText="Everyone wants to know this, so just show it"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="One open at a time"
          text="Items with the same name close each other."
          code={faqCode}
        >
          <FaqExample />
        </Example>
        <Example
          title="More options in a form"
          text="Hidden fields are sent too."
          code={advancedCode}
        >
          <AdvancedExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="AccordionItem is a normal <details>, and AccordionTrigger is its <summary>."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="open"
            type="boolean"
            text="Open at the start"
            initial="false"
          />
          <Option
            name="name"
            type="string"
            text="Only one item with this name can be open"
          />
          <Option
            name="onToggle"
            type="function"
            text="Runs when an item opens or closes"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because the browser opens and closes it."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next question</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Opens or closes it</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Searching the page with Ctrl + F also finds closed text in Chrome, and
          opens it.
        </p>
      </Section>
    </DocPage>
  );
}
