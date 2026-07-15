import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import source from "@/components/ui/switch.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import MoreExample from "./more";
import moreCode from "./more.tsx?raw";
import SettingsExample from "./settings";
import settingsCode from "./settings.tsx?raw";

export default function SwitchPage() {
  return (
    <DocPage
      title="Switch"
      lead="Turns something on or off, at once."
      name="switch"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false }}
        render={(props) => (
          <Label className="flex items-center gap-3">
            <Switch defaultChecked {...props} />
            Notifications
          </Label>
        )}
        usage={(props) => `import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

<Label className="flex items-center gap-3">
  <Switch defaultChecked${props} />
  Notifications
</Label>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="A switch works like a light switch: nobody presses Save after it."
      >
        <Choice
          good={
            <div className="grid justify-items-start gap-3">
              <Label className="flex items-center gap-2.5">
                <Checkbox defaultChecked />
                Show my email
              </Label>
              <Button size="sm">Save</Button>
            </div>
          }
          goodText="In a form with Save, use a Checkbox"
          bad={
            <div className="grid justify-items-start gap-3">
              <Label className="flex items-center gap-2.5">
                <Switch defaultChecked />
                Show my email
              </Label>
              <Button size="sm">Save</Button>
            </div>
          }
          badText="Is it on now, or only after Save?"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="A list of settings"
          text="The whole row can be clicked."
          code={settingsCode}
        >
          <SettingsExample />
        </Example>
        <Example
          title="One setting needs another"
          text="The second one can only be used when the first is on."
          code={moreCode}
        >
          <MoreExample />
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
            text="On at the start, and the browser keeps the value"
            initial="false"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="It is a real checkbox that screen readers call a switch."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the switch</td>
          </tr>
          <tr>
            <td>
              <Key>Space</Key>
            </td>
            <td>Turns it on or off</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
