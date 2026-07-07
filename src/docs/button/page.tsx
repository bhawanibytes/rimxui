import { Button } from "@/components/ui/button";
import source from "@/components/ui/button.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import IconExample from "./icon";
import iconCode from "./icon.tsx?raw";
import LinkExample from "./link";
import linkCode from "./link.tsx?raw";
import SaveExample from "./save";
import saveCode from "./save.tsx?raw";

export default function ButtonPage() {
  return (
    <DocPage
      title="Button"
      lead="Starts an action. To move to another page, use a link."
      name="button"
      author={{ name: "Vinay Rajput", github: "vinayrajput05" }}
    >
      <Playground
        options={{
          variant: ["default", "outline", "secondary", "ghost", "destructive"],
          size: ["default", "sm", "lg"],
          loading: false,
          disabled: false,
        }}
        render={(props) => <Button {...props}>Save changes</Button>}
        usage={(props) =>
          `import { Button } from "@/components/ui/button";\n\n<Button${props}>Save changes</Button>`
        }
        source={source}
      />

      <Section
        title="Choose the right one"
        intro="The look tells people how important an action is."
      >
        <Choice
          good={
            <>
              <Button variant="ghost">Cancel</Button>
              <Button>Publish</Button>
            </>
          }
          goodText="One main button, so the next step is clear"
          bad={
            <>
              <Button>Cancel</Button>
              <Button>Publish</Button>
            </>
          }
          badText="Two main buttons compete with each other"
        />
        <Choice
          good={
            <>
              <Button variant="outline">Keep it</Button>
              <Button variant="destructive">Delete project</Button>
            </>
          }
          goodText="The label says what will happen"
          bad={
            <>
              <Button variant="outline">No</Button>
              <Button variant="destructive">Yes</Button>
            </>
          }
          badText="“Yes” only makes sense if you read the question"
        />
      </Section>

      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Save a form"
          text="The button waits until the work is done, so nobody saves twice."
          code={saveCode}
        >
          <SaveExample />
        </Example>
        <Example
          title="Only an icon"
          text="Screen readers need a name for it, so add a label."
          code={iconCode}
        >
          <IconExample />
        </Example>
        <Example
          title="A link that looks like a button"
          text="Use a real link, so people can open it in a new tab."
          code={linkCode}
        >
          <LinkExample />
        </Example>
      </Section>

      <Section
        title="Options"
        intro="It also takes everything a normal <button> does, such as onClick and className."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="variant"
            type='"default" | "outline" | "secondary" | "ghost" | "destructive"'
            text="How much attention it gets"
            initial='"default"'
          />
          <Option
            name="size"
            type='"default" | "sm" | "lg" | "icon"'
            text="Height and text size. “icon” makes it square"
            initial='"default"'
          />
          <Option
            name="loading"
            type="boolean"
            text="Shows a spinner and blocks further clicks"
            initial="false"
          />
        </Table>
      </Section>

      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because it is a real button."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the button. The outline shows where you are</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Presses it</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Inside a form, a button sends the form. Add{" "}
          <code className="text-sm text-foreground">type="button"</code> if it
          shouldn't.
        </p>
      </Section>
    </DocPage>
  );
}
