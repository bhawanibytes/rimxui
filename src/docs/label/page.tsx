import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import source from "@/components/ui/label.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Option, Table } from "@/site/Table";
import OptionalExample from "./optional";
import optionalCode from "./optional.tsx?raw";
import SeparateExample from "./separate";
import separateCode from "./separate.tsx?raw";

export default function LabelPage() {
  return (
    <DocPage
      title="Label"
      lead="The name of a field. Put the field inside it, and they belong together."
      name="label"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false }}
        render={(props) => (
          <Label className="w-full max-w-64">
            Full name
            <Input autoComplete="name" {...props} />
          </Label>
        )}
        usage={(props) =>
          `import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<Label>
  Full name
  <Input autoComplete="name"${props} />
</Label>`
        }
        source={source}
      />

      <Section
        title="Choose the right one"
        intro="Short names are read, long ones are skipped."
      >
        <Choice
          good={
            <Label className="w-full max-w-56">
              Phone number
              <Input type="tel" />
            </Label>
          }
          goodText="Two words are enough"
          bad={
            <Label className="w-full max-w-56">
              Please enter the phone number that we can use to call you
              <Input type="tel" />
            </Label>
          }
          badText="The important words come late"
        />
      </Section>

      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Mark what is optional"
          text="Most fields are needed, so mark the few that aren't."
          code={optionalCode}
        >
          <OptionalExample />
        </Example>
        <Example
          title="Next to the field"
          text="When the field can't be inside, connect them with an id."
          code={separateCode}
        >
          <SeparateExample />
        </Example>
      </Section>

      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal <label> does."
      >
        <Table head={["Name", "What it does"]}>
          <Option
            name="htmlFor"
            type="string"
            text="The id of the field, when the field is not inside the label"
          />
        </Table>
      </Section>

      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because it is a real label."
      >
        <p className="text-muted-foreground">
          Screen readers say the label when people reach the field. A click on
          the label moves to the field, which helps on small screens.
        </p>
      </Section>
    </DocPage>
  );
}
