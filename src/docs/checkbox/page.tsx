import { Checkbox } from "@/components/ui/checkbox";
import source from "@/components/ui/checkbox.tsx?raw";
import { Label } from "@/components/ui/label";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import AllExample from "./all";
import allCode from "./all.tsx?raw";
import TermsExample from "./terms";
import termsCode from "./terms.tsx?raw";

export default function CheckboxPage() {
  return (
    <DocPage
      title="Checkbox"
      lead="Yes or no, or several choices from a list."
      name="checkbox"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false, "aria-invalid": false }}
        render={(props) => (
          <Label className="flex items-center gap-2.5">
            <Checkbox defaultChecked {...props} />
            Send me news
          </Label>
        )}
        usage={(props) => `import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

<Label className="flex items-center gap-2.5">
  <Checkbox defaultChecked${props} />
  Send me news
</Label>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="A tick should always mean yes."
      >
        <Choice
          good={
            <Label className="flex items-center gap-2.5">
              <Checkbox />
              Send me news
            </Label>
          }
          goodText="A tick means yes"
          bad={
            <Label className="flex items-center gap-2.5">
              <Checkbox />
              Don't send me news
            </Label>
          }
          badText="People have to think twice"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Accept before going on"
          text="“required” is enough. The browser asks for the tick."
          code={termsCode}
        >
          <TermsExample />
        </Example>
        <Example
          title="Choose all"
          text="The first box shows a line when only some are chosen."
          code={allCode}
        >
          <AllExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal checkbox does. These help the most:"
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="checked"
            type="boolean"
            text="Set it together with onChange, when your code keeps the value"
          />
          <Option
            name="defaultChecked"
            type="boolean"
            text="Ticked at the start, and the browser keeps the value"
            initial="false"
          />
          <Option
            name="required"
            type="boolean"
            text="The form can only be sent with a tick"
            initial="false"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because it is a real checkbox."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the box</td>
          </tr>
          <tr>
            <td>
              <Key>Space</Key>
            </td>
            <td>Sets or removes the tick</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
