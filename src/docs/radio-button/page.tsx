import { Label } from "@/components/ui/label";
import { RadioButton } from "@/components/ui/radio-button";
import source from "@/components/ui/radio-button.tsx?raw";
import { Select } from "@/components/ui/select";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import CardsExample from "./cards";
import cardsCode from "./cards.tsx?raw";
import OtherExample from "./other";
import otherCode from "./other.tsx?raw";

export default function RadioButtonPage() {
  return (
    <DocPage
      title="Radio button"
      lead="One choice from a few, all visible at once."
      name="radio-button"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false, "aria-invalid": false }}
        render={(props) => (
          <fieldset className="grid gap-2.5">
            <Label className="flex items-center gap-2.5">
              <RadioButton name="size" defaultChecked {...props} />
              Small
            </Label>
            <Label className="flex items-center gap-2.5">
              <RadioButton name="size" {...props} />
              Large
            </Label>
          </fieldset>
        )}
        usage={(props) => `import { Label } from "@/components/ui/label";
import { RadioButton } from "@/components/ui/radio-button";

<Label className="flex items-center gap-2.5">
  <RadioButton name="size" value="small" defaultChecked${props} />
  Small
</Label>
<Label className="flex items-center gap-2.5">
  <RadioButton name="size" value="large"${props} />
  Large
</Label>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="Up to about five choices fit well."
      >
        <Choice
          good={
            <div className="grid gap-2.5">
              <Label className="flex items-center gap-2.5">
                <RadioButton name="good" defaultChecked />
                Every day
              </Label>
              <Label className="flex items-center gap-2.5">
                <RadioButton name="good" />
                Every week
              </Label>
              <Label className="flex items-center gap-2.5">
                <RadioButton name="good" />
                Never
              </Label>
            </div>
          }
          goodText="Three choices, seen at a glance"
          bad={
            <Select aria-label="How often" className="w-40">
              <option>Every day</option>
            </Select>
          }
          badText="A list hides them behind a click"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="As cards"
          text="The whole card can be clicked, and the chosen one stands out."
          code={cardsCode}
        >
          <CardsExample />
        </Example>
        <Example
          title="Ask for more"
          text="Choose “Other”, and a field appears."
          code={otherCode}
        >
          <OtherExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal radio button does. These help the most:"
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="name"
            type="string"
            text="The same for all choices that belong together"
          />
          <Option
            name="value"
            type="string"
            text="What the form sends for this choice"
          />
          <Option
            name="defaultChecked"
            type="boolean"
            text="Chosen at the start"
            initial="false"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because they are real radio buttons."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the chosen one</td>
          </tr>
          <tr>
            <td>
              <Key>↑</Key> or <Key>↓</Key>
            </td>
            <td>Chooses the one before or after</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Put the group in a{" "}
          <code className="text-sm text-foreground">fieldset</code> with a{" "}
          <code className="text-sm text-foreground">legend</code>, so screen
          readers say the question too.
        </p>
      </Section>
    </DocPage>
  );
}
