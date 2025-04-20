import PreviewWrapper from "../PreviewWrapper";
import { Toggle } from "../Toggle/Toggle";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const TogglePage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Toggle"
        description="A toggle component that allows users to switch between two states. It can be used for various purposes like enabling/disabling features, switching themes, or toggling between different views."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/toggle.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/toggle.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/toggle.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/toggle.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Examples
        </Typography>
        <Typography>
          The Toggle component comes with different variants and sizes to suit
          various use cases.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Toggle Component"
          preview={
            <Toggle variant="outline" aria-label="Outline toggle">
              <p>Click Me</p>
            </Toggle>
          }
          code={`
<Toggle variant="outline" aria-label="Outline toggle">
  <p>Click Me</p>
</Toggle>
`}
          variant="default"
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Descriptive Labels",
        description:
          "Always provide an aria-label or aria-labelledby to make the toggle accessible.",
      },
      {
        title: "Clear State Indication",
        description:
          "Make sure the toggle's state is clearly visible through styling and ARIA attributes.",
      },
      {
        title: "Consistent Sizing",
        description:
          "Use consistent sizing across your application for better visual harmony.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overloading with Content",
        description:
          "Avoid putting too much content inside the toggle. Keep it simple and focused.",
      },
      {
        title: "Inconsistent States",
        description:
          "Don't use different styles for the same state across your application.",
      },
      {
        title: "Missing Labels",
        description:
          "Never omit accessibility labels as it makes the component unusable for screen readers.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Toggle Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const toggleProps = [
      {
        name: "variant",
        type: '"default" | "outline"',
        defaultValue: '"default"',
        description: "The visual style variant of the toggle.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "The size of the toggle.",
      },
      {
        name: "pressed",
        type: "boolean",
        defaultValue: "false",
        description: "The controlled state of the toggle.",
      },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        defaultValue: "undefined",
        description: "Callback fired when the pressed state changes.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the toggle.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "required",
        description: "The content to be displayed within the toggle.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Toggle Props",
            props: toggleProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-2xl flex flex-col gap-3 mx-auto">
        {renderIntroduction()}
        {renderExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
};

export default TogglePage;
