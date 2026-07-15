import { Label } from "@/components/ui/label";
import { RadioButton } from "@/components/ui/radio-button";
import { Select } from "@/components/ui/select";
import source from "@/components/ui/select.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import GroupsExample from "./groups";
import groupsCode from "./groups.tsx?raw";
import SortExample from "./sort";
import sortCode from "./sort.tsx?raw";

export default function SelectPage() {
  return (
    <DocPage
      title="Select"
      lead="One choice from a longer list."
      name="select"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false, "aria-invalid": false }}
        render={(props) => (
          <Label className="w-full max-w-56">
            Country
            <Select {...props}>
              <option>Germany</option>
              <option>India</option>
              <option>Portugal</option>
            </Select>
          </Label>
        )}
        usage={(props) => `import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

<Label>
  Country
  <Select${props}>
    <option>Germany</option>
    <option>India</option>
    <option>Portugal</option>
  </Select>
</Label>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="It saves space, but hides the choices until someone opens it."
      >
        <Choice
          good={
            <div className="flex gap-5">
              <Label className="flex items-center gap-2.5">
                <RadioButton name="ship" defaultChecked />
                Pick up
              </Label>
              <Label className="flex items-center gap-2.5">
                <RadioButton name="ship" />
                Delivery
              </Label>
            </div>
          }
          goodText="For a few choices, use Radio buttons"
          bad={
            <Select aria-label="Shipping" className="w-36">
              <option>Pick up</option>
            </Select>
          }
          badText="Two choices don't need a list"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Groups and an empty start"
          text="Nothing is chosen until the person decides."
          code={groupsCode}
        >
          <GroupsExample />
        </Example>
        <Example
          title="Change something at once"
          text="Choose another order, and the files move."
          code={sortCode}
        >
          <SortExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal <select> does. These help the most:"
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="value"
            type="string"
            text="Set it together with onChange, when your code keeps the value"
          />
          <Option
            name="defaultValue"
            type="string"
            text="Chosen at the start, and the browser keeps the value"
          />
          <Option
            name="required"
            type="boolean"
            text="The form can only be sent with a choice"
            initial="false"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="The browser opens its own list. On phones, that is the large one people know."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Space</Key>
            </td>
            <td>Opens the list</td>
          </tr>
          <tr>
            <td>
              <Key>↑</Key> or <Key>↓</Key>
            </td>
            <td>Moves through the choices</td>
          </tr>
          <tr>
            <td>
              <Key>A</Key> to <Key>Z</Key>
            </td>
            <td>Jumps to the choice that starts with this letter</td>
          </tr>
          <tr>
            <td>
              <Key>Esc</Key>
            </td>
            <td>Closes the list</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
