import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OtpInput } from "@/components/ui/otp-input";
import source from "@/components/ui/otp-input.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import CheckExample from "./check";
import checkCode from "./check.tsx?raw";
import ResendExample from "./resend";
import resendCode from "./resend.tsx?raw";

export default function OtpInputPage() {
  return (
    <DocPage
      title="OTP input"
      lead="For the short code people get by email or SMS."
      name="otp-input"
      author={{ name: "Abhishek Sajwan", github: "abhisheksajwan07" }}
    >
      <Playground
        options={{ disabled: false, "aria-invalid": false }}
        render={(props) => (
          <Label className="w-full max-w-74">
            Code
            <OtpInput {...props} />
          </Label>
        )}
        usage={(props) => `import { Label } from "@/components/ui/label";
import { OtpInput } from "@/components/ui/otp-input";

<Label>
  Code
  <OtpInput${props} />
</Label>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="The boxes tell people how long the code is."
      >
        <Choice
          good={
            <OtpInput
              aria-label="Code"
              defaultValue="419"
              className="max-w-60"
            />
          }
          goodText="Everyone sees that three digits are missing"
          bad={
            <Input aria-label="Code" defaultValue="419" className="max-w-60" />
          }
          badText="How many digits are left?"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Check it when it is complete"
          text="No button needed. Pasting “123 456” works too."
          code={checkCode}
        >
          <CheckExample />
        </Example>
        <Example
          title="Send a new code"
          text="The button waits, so nobody sends ten codes at once."
          code={resendCode}
        >
          <ResendExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It takes everything a normal <input> does. className changes the row of boxes."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="maxLength"
            type="number"
            text="How many digits"
            initial="6"
          />
          <Option
            name="value"
            type="string"
            text="Set it together with onChange, when your code keeps the value"
          />
          <Option
            name="aria-invalid"
            type="boolean"
            text="Red boxes, and screen readers say the code is wrong"
            initial="false"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="For the keyboard and screen readers, it is one field, not six."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>0</Key> to <Key>9</Key>
            </td>
            <td>Fills the next box</td>
          </tr>
          <tr>
            <td>
              <Key>Backspace</Key>
            </td>
            <td>Removes the last digit</td>
          </tr>
          <tr>
            <td>
              <Key>Ctrl</Key> <Key>V</Key>
            </td>
            <td>Pastes the whole code</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Phones offer the code from an SMS above the keyboard.
        </p>
      </Section>
    </DocPage>
  );
}
