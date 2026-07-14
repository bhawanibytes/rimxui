import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import source from "@/components/ui/textarea.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import CountExample from "./count";
import countCode from "./count.tsx?raw";
import SendExample from "./send";
import sendCode from "./send.tsx?raw";

export default function TextareaPage() {
  return (
    <DocPage
      title="Textarea"
      lead="Several lines of text. It grows while people type."
      name="textarea"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false, "aria-invalid": false }}
        render={(props) => (
          <Label className="w-full max-w-72">
            Message
            <Textarea placeholder="How can we help?" {...props} />
          </Label>
        )}
        usage={(props) =>
          `import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

<Label>
  Message
  <Textarea placeholder="How can we help?"${props} />
</Label>`
        }
        source={source}
      />

      <Section
        title="Choose the right one"
        intro="The size of a field tells people how much to write."
      >
        <Choice
          good={
            <Label className="w-full max-w-56">
              What happened?
              <Textarea defaultValue="The upload stops at 80 percent. It started this morning." />
            </Label>
          }
          goodText="People can read their whole answer"
          bad={
            <Label className="w-full max-w-56">
              What happened?
              <Input defaultValue="The upload stops at 80 percent. It started this morning." />
            </Label>
          }
          badText="A long answer is cut off in an Input"
        />
      </Section>

      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Count the characters"
          text="People see how much room is left before they reach the end."
          code={countCode}
        >
          <CountExample />
        </Example>
        <Example
          title="Send with the keyboard"
          text="Enter starts a new line, so Ctrl + Enter sends the form."
          code={sendCode}
        >
          <SendExample />
        </Example>
      </Section>

      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal <textarea> does. These help the most:"
      >
        <Table head={["Name", "What it does"]}>
          <Option
            name="maxLength"
            type="number"
            text="Stops at this many characters"
          />
          <Option
            name="aria-invalid"
            type="boolean"
            text="Red border, and screen readers say the value is wrong"
          />
          <Option
            name="className"
            type="string"
            text="“max-h-60” stops the growing, “resize-none” hides the handle"
          />
        </Table>
        <p className="mt-4 text-muted-foreground">
          Older browsers don't grow it. There, people can pull it larger.
        </p>
      </Section>

      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because it is a real textarea."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Enter</Key>
            </td>
            <td>Starts a new line</td>
          </tr>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next field</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
