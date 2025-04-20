import { Checkbox } from "../Checkbox/Checkbox";
import { CliTabs } from "../CliTabs/CliTab";
import { Label } from "../Label/Label";
import PreviewWrapper from "../PreviewWrapper";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const CheckboxPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Checkbox"
        description="A checkbox is a control that allows users to select one or more options from a set. It can be used in forms, settings, and other interactive elements where users need to make binary choices."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/checkbox.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/checkbox.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/checkbox.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/checkbox.json",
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
          Checkboxes can be used in various ways to create interactive forms and
          settings.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Basic Checkbox"
          variant="centered"
          preview={
            <form>
              <div className="flex justify-center items-center gap-2">
                <Checkbox />
                <Label>terms and conditions</Label>
              </div>
            </form>
          }
          code={`
<form>
  <div className="flex justify-center items-center gap-2">
    <Checkbox />
    <Label>terms and conditions</Label>
  </div>
</form>
`}
        />

        <PreviewWrapper
          label="Disabled Checkbox"
          variant="centered"
          preview={
            <form>
              <div className="flex justify-center items-center gap-2">
                <Checkbox disabled />
                <Label>terms and conditions</Label>
              </div>
            </form>
          }
          code={`
<form>
  <div className="flex justify-center items-center gap-2">
    <Checkbox disabled/>
    <Label>terms and conditions</Label>
  </div>
</form>
`}
        />

        <PreviewWrapper
          label="Checkbox with Different Variants"
          variant="centered"
          preview={
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Checkbox variant="default" />
                <Label>Default</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox variant="outline" />
                <Label>Outline</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox variant="filled" />
                <Label>Filled</Label>
              </div>
            </div>
          }
          code={`
<div className="space-y-4">
  <div className="flex items-center gap-2">
    <Checkbox variant="default" />
    <Label>Default</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox variant="outline" />
    <Label>Outline</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox variant="filled" />
    <Label>Filled</Label>
  </div>
</div>
`}
        />

        <PreviewWrapper
          label="Checkbox with Different Sizes"
          variant="centered"
          preview={
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Checkbox size="sm" />
                <Label>Small</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox size="default" />
                <Label>Default</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox size="lg" />
                <Label>Large</Label>
              </div>
            </div>
          }
          code={`
<div className="space-y-4">
  <div className="flex items-center gap-2">
    <Checkbox size="sm" />
    <Label>Small</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox size="default" />
    <Label>Default</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox size="lg" />
    <Label>Large</Label>
  </div>
</div>
`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Labels",
        description:
          "Always provide clear, descriptive labels for checkboxes to ensure users understand what they're selecting.",
      },
      {
        title: "Logical Grouping",
        description:
          "Group related checkboxes together and use appropriate spacing to show their relationship.",
      },
      {
        title: "Accessibility",
        description:
          "Ensure checkboxes are properly labeled and can be operated using both mouse and keyboard.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overuse",
        description:
          "Don't use checkboxes for actions that should be buttons or for mutually exclusive options (use radio buttons instead).",
      },
      {
        title: "Ambiguous Labels",
        description:
          "Avoid vague or unclear labels that don't clearly indicate the consequence of selection.",
      },
      {
        title: "Hidden States",
        description:
          "Don't hide the checkbox state - always make it clear whether an option is selected or not.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Checkbox Guidelines"
        description="Following these guidelines will help maintain consistency and usability across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const checkboxProps = [
      {
        name: "variant",
        type: '"default" | "outline" | "filled"',
        defaultValue: '"default"',
        description: "The visual style variant of the checkbox.",
      },
      {
        name: "colorScheme",
        type: '"primary" | "secondary" | "destructive" | "success"',
        defaultValue: '"primary"',
        description: "The color scheme of the checkbox.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "The size of the checkbox.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        description: "The label text to display next to the checkbox.",
      },
      {
        name: "labelPosition",
        type: '"left" | "right"',
        defaultValue: '"right"',
        description: "The position of the label relative to the checkbox.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the checkbox is in an indeterminate state.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the checkbox is disabled.",
      },
      {
        name: "checked",
        type: "boolean",
        defaultValue: "false",
        description: "The controlled checked state of the checkbox.",
      },
      {
        name: "onChange",
        type: "(event: React.ChangeEvent<HTMLInputElement>) => void",
        defaultValue: "undefined",
        description: "Callback fired when the checked state changes.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Checkbox Props",
            props: checkboxProps,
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

export default CheckboxPage;
