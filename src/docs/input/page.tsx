import { Input } from "@/components/ui/input";
import source from "@/components/ui/input.tsx?raw";
import { Label } from "@/components/ui/label";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Option, Table } from "@/site/Table";
import ErrorExample from "./error";
import errorCode from "./error.tsx?raw";
import PasswordExample from "./password";
import passwordCode from "./password.tsx?raw";
import SearchExample from "./search";
import searchCode from "./search.tsx?raw";

export default function InputPage() {
  return (
    <DocPage
      title="Input"
      lead="One line of text. For longer answers, use a Textarea."
      name="input"
      author={{ name: "Md Arshad", github: "mdArshad10" }}
    >
      <Playground
        options={{ disabled: false, "aria-invalid": false }}
        render={(props) => (
          <Label className="w-full max-w-64">
            Email
            <Input type="email" placeholder="you@example.com" {...props} />
          </Label>
        )}
        usage={(props) =>
          `import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<Label>
  Email
  <Input type="email" placeholder="you@example.com"${props} />
</Label>`
        }
        source={source}
      />

      <Section
        title="Choose the right one"
        intro="People should always see what a field is for, and what went wrong."
      >
        <Choice
          good={
            <Label className="w-full max-w-52">
              City
              <Input defaultValue="Jaipur" />
            </Label>
          }
          goodText="The label stays when the field is filled"
          bad={<Input placeholder="City" className="max-w-52" />}
          badText="A placeholder disappears as soon as someone types"
        />
        <Choice
          good={
            <div className="grid w-full max-w-52 gap-1.5 text-sm">
              <Input aria-label="Password" aria-invalid defaultValue="rimx" />
              <span className="text-destructive">Use 8 characters or more</span>
            </div>
          }
          goodText="The message says how to fix it"
          bad={
            <div className="grid w-full max-w-52 gap-1.5 text-sm">
              <Input aria-label="Password" aria-invalid defaultValue="rimx" />
              <span className="text-destructive">Invalid value</span>
            </div>
          }
          badText="Now people have to guess"
        />
      </Section>

      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Show an error"
          text="Press Continue with an empty field. Screen readers read the message out."
          code={errorCode}
        >
          <ErrorExample />
        </Example>
        <Example
          title="Show the password"
          text="Fewer typing mistakes, above all on phones."
          code={passwordCode}
        >
          <PasswordExample />
        </Example>
        <Example
          title="With an icon"
          text="The icon lies on top, and the text starts after it."
          code={searchCode}
        >
          <SearchExample />
        </Example>
      </Section>

      <Section
        title="Options"
        intro="It has no options of its own. It takes everything a normal <input> does. These help the most:"
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="type"
            type='"text" | "email" | "password" | "tel" | "date" | ...'
            text="Phones show the right keyboard for it"
            initial='"text"'
          />
          <Option
            name="autoComplete"
            type='"email" | "name" | "current-password" | ...'
            text="Lets the browser fill in what it knows"
          />
          <Option
            name="aria-invalid"
            type="boolean"
            text="Red border, and screen readers say the value is wrong"
            initial="false"
          />
        </Table>
      </Section>

      <Section
        title="Keyboard and screen readers"
        intro="Works without extra code, because it is a real input."
      >
        <p className="text-muted-foreground">
          Every input needs a name. Put it inside a Label, or add{" "}
          <code className="text-sm text-foreground">aria-label</code> if there
          is no room for one.
        </p>
      </Section>
    </DocPage>
  );
}
