import { MorphedButton } from "@/components/ui/morphed-button";
import source from "@/components/ui/morphed-button.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import CopyExample from "./copy";
import copyCode from "./copy.tsx?raw";
import ErrorExample from "./error";
import errorCode from "./error.tsx?raw";

export default function MorphedButtonPage() {
  return (
    <DocPage
      title="Morphed button"
      lead="Shows that it is working, and that it worked."
      name="morphed-button"
      author={{ name: "Abhishek Sajwan", github: "abhisheksajwan07" }}
    >
      <Playground
        options={{
          variant: ["default", "outline", "secondary"],
          size: ["default", "sm", "lg"],
        }}
        render={(props) => (
          <MorphedButton
            {...props}
            done="Saved"
            action={() => new Promise((done) => setTimeout(done, 1200))}
          >
            Save changes
          </MorphedButton>
        )}
        usage={(
          props,
        ) => `import { MorphedButton } from "@/components/ui/morphed-button";

<MorphedButton${props}
  done="Saved"
  action={() => fetch("/api/save", { method: "POST" })}
>
  Save changes
</MorphedButton>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="The answer appears where people are already looking."
      >
        <Choice
          good={
            <MorphedButton done="Saved" action={async () => {}}>
              Save changes
            </MorphedButton>
          }
          goodText="For work of a few seconds on this page"
          bad={<MorphedButton action={async () => {}}>Next page</MorphedButton>}
          badText="The page changes anyway. A Button is enough"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Copy a link"
          text="Quick work goes almost straight to “Copied”."
          code={copyCode}
        >
          <CopyExample />
        </Example>
        <Example
          title="When it fails"
          text="The button comes back, and a line says why."
          code={errorCode}
        >
          <ErrorExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything Button does, such as variant and size."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="action"
            type="() => Promise"
            text="Your work. If it fails, the button goes back to the start"
          />
          <Option
            name="done"
            type="string"
            text="What the button says for 2 seconds when it worked"
            initial='"Done"'
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="It keeps the focus while it changes, and ignores a second click."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Starts the work</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          For people who turned off motion, it changes without moving.
        </p>
      </Section>
    </DocPage>
  );
}
