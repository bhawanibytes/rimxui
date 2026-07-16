import { CliTabs } from "@/components/ui/cli-tabs";
import source from "@/components/ui/cli-tabs.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import LinesExample from "./lines";
import linesCode from "./lines.tsx?raw";
import SystemsExample from "./systems";
import systemsCode from "./systems.tsx?raw";

export default function CliTabsPage() {
  return (
    <DocPage
      title="CLI tabs"
      lead="The same command for different tools, ready to copy."
      name="cli-tabs"
      author={{ name: "Bhawani Singh", github: "bhawanibytes" }}
    >
      <Playground
        options={{}}
        render={() => (
          <CliTabs
            className="max-w-96"
            commands={{
              npm: "npm install framer-motion",
              pnpm: "pnpm add framer-motion",
              yarn: "yarn add framer-motion",
              bun: "bun add framer-motion",
            }}
          />
        )}
        usage={() => `import { CliTabs } from "@/components/ui/cli-tabs";

<CliTabs
  commands={{
    npm: "npm install framer-motion",
    pnpm: "pnpm add framer-motion",
    yarn: "yarn add framer-motion",
    bun: "bun add framer-motion",
  }}
/>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="All tabs do the same job. People choose their tool and ignore the rest."
      >
        <Choice
          good={<CliTabs commands={{ npm: "npm run dev", pnpm: "pnpm dev" }} />}
          goodText="One job, two tools"
          bad={
            <CliTabs
              commands={{ Install: "npm install", Start: "npm run dev" }}
            />
          }
          badText="Two steps. Many people miss the second one"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="For each system"
          text="The names of the tabs are up to you."
          code={systemsCode}
        >
          <SystemsExample />
        </Example>
        <Example
          title="More than one line"
          text="The button copies all of them."
          code={linesCode}
        >
          <LinesExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <div> does."
      >
        <Table head={["Name", "What it does"]}>
          <Option
            name="commands"
            type="Record<string, string>"
            text="The name of each tab and its command. The first one is shown"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="The tabs are buttons, and screen readers say which one is pressed."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the next tab, then to the copy button</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Shows the command, or copies it</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
