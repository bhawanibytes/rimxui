import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import source from "@/components/ui/theme-toggle.tsx?raw";
import { Code } from "@/site/Code";
import { CopyButton } from "@/site/CopyButton";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import SystemExample from "./system";
import systemCode from "./system.tsx?raw";

const headScript = `<script>
  const theme = localStorage.getItem("theme");
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  if (theme ? theme === "dark" : dark)
    document.documentElement.classList.add("dark");
</script>`;

export default function ThemeTogglePage() {
  return (
    <DocPage
      title="Theme toggle"
      lead="Switches between light and dark, and remembers it."
      name="theme-toggle"
      author={{ name: "Abhishek Sajwan", github: "abhisheksajwan07" }}
    >
      <Playground
        options={{ variant: ["ghost", "outline", "secondary"] }}
        render={(props) => <ThemeToggle {...props} />}
        usage={(
          props,
        ) => `import { ThemeToggle } from "@/components/ui/theme-toggle";

<ThemeToggle${props} />`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="One small button in the header is enough."
      >
        <Choice
          good={
            <div className="flex w-full max-w-56 items-center justify-between rounded-lg border px-3 py-1.5 text-sm font-semibold">
              Studio <ThemeToggle />
            </div>
          }
          goodText="Always in the same place"
          bad={<Button>Try our new dark mode!</Button>}
          badText="It is a setting, not news"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="A setting with three choices"
          text="“Like my device” follows the phone or computer."
          code={systemCode}
        >
          <SystemExample />
        </Example>
      </Section>
      <Section
        title="No white flash"
        intro="Put this in the <head> of your page. It sets the theme before anything is drawn."
      >
        <div className="relative overflow-hidden rounded-2xl border border-hair bg-sunk">
          <div className="overflow-x-auto px-[18px] py-4">
            <Code>{headScript}</Code>
          </div>
          <CopyButton
            text={headScript}
            label="Copy code"
            className="absolute top-2.5 right-2.5"
          />
        </div>
      </Section>
      <Section
        title="Options"
        intro="It takes everything Button does, except onClick and children."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="variant"
            type='"default" | "outline" | "secondary" | "ghost"'
            text="The look"
            initial='"ghost"'
          />
          <Option
            name="aria-label"
            type="string"
            text="The name for screen readers, in your language"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="It is a normal button with a name."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the button</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Switches the theme</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
