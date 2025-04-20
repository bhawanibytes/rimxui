import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const CliTabPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="CLI Tabs"
        description="CLI Tabs is a component that displays command-line interface commands in a tabbed interface, making it easy to show different package manager commands side by side. It's perfect for documentation sites and technical guides."
      />
    </div>
  );

  const renderInstallation = () => (
    <section id="#installation">
      <h1 className="text-h4 mb-6">Installation</h1>
      <CliTabs
        commands={{
          pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/cli-tab.json",
          npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/cli-tab.json",
          bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/cli-tab.json",
          yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/cli-tab.json",
        }}
      />
    </section>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Examples
        </Typography>
        <Typography>
          CLI Tabs can be used to display various types of commands and
          instructions.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Basic Usage"
          preview={
            <CliTabs
              commands={{
                pnpm: "pnpm's example command",
                npm: "npx's example command",
                bun: "bunx's example command",
                yarn: "yarn's example command",
              }}
            />
          }
          code={`
import { CliTabs } from "@/components/ui/clitabs"
  
function clitab () {
  return (
    <CliTabs
      commands={{
        pnpm: "pnpm's example command",
        npm: "npx's example command",
        bun: "bunx's example command",
        yarn: "yarn's example command",
      }}
    />
  )
}
`}
          variant="default"
        />

        <PreviewWrapper
          label="Custom Commands"
          preview={
            <CliTabs
              commands={{
                pnpm: "pnpm add @rimxui/cli-tabs",
                npm: "npm install @rimxui/cli-tabs",
                bun: "bun add @rimxui/cli-tabs",
                yarn: "yarn add @rimxui/cli-tabs",
              }}
            />
          }
          code={`
<CliTabs
  commands={{
    pnpm: "pnpm add @rimxui/cli-tabs",
    npm: "npm install @rimxui/cli-tabs",
    bun: "bun add @rimxui/cli-tabs",
    yarn: "yarn add @rimxui/cli-tabs",
  }}
/>
`}
          variant="default"
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Command Descriptions",
        description:
          "Use clear and concise command descriptions that accurately represent what each command does.",
      },
      {
        title: "Consistent Formatting",
        description:
          "Maintain consistent formatting across all commands to improve readability.",
      },
      {
        title: "Relevant Package Managers",
        description:
          "Only include package managers that are relevant to your project or documentation.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overly Complex Commands",
        description:
          "Avoid using overly complex commands that might confuse users. Break them down into simpler steps if needed.",
      },
      {
        title: "Inconsistent Syntax",
        description:
          "Don't mix different command syntaxes or styles within the same CLI Tabs component.",
      },
      {
        title: "Unnecessary Package Managers",
        description:
          "Don't include package managers that aren't commonly used or supported by your project.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="CLI Tabs Guidelines"
        description="Following these guidelines will help maintain consistency and clarity in your documentation."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const cliTabsProps = [
      {
        name: "commands",
        type: "Record<string, string>",
        defaultValue: "required",
        description:
          "Object containing commands for different package managers.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the component.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "CLI Tabs Props",
            props: cliTabsProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-2xl flex flex-col gap-3 mx-auto">
        {renderIntroduction()}
        {renderInstallation()}
        {renderExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
};

export default CliTabPage;
