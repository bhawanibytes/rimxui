import { Label } from "../Label/Label";
import { Input } from "../Input/Input";
import PreviewWrapper from "../PreviewWrapper";
import Button from "../ui/Button";
import { CliTabs } from "../CliTabs/CliTab";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";
import { Typography } from "../Typography/Typography";

const InputPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Input"
        description="The Input component provides a flexible and customizable text input field for collecting user data. It supports various styles, sizes, and states to match your application's design system."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/input.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/input.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/input.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/input.json",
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
          The Input component can be used in various ways to collect user data.
          Here are some common examples:
        </Typography>
      </div>

      <div className="grid gap-6">
        <PreviewWrapper
          label="Basic Form"
          variant="centered"
          preview={
            <form className="space-y-4">
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="mb-4"
                />
              </div>
              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  className="mb-4"
                />
              </div>
              <Button label="Signup" className="text-white" />
            </form>
          }
          code={`
<form className="space-y-4">
  <div>
    <Label>Email</Label>
    <Input type="email" placeholder="Enter your email" className="mb-4" />
  </div>
  <div>
    <Label>Password</Label>
    <Input type="password" placeholder="Enter your password" className="mb-4" />
  </div>
  <Button label="Signup" className="text-white" />
</form>
`}
        />

        <PreviewWrapper
          label="Variants"
          variant="centered"
          preview={
            <div className="space-y-4">
              <Input variant="default" placeholder="Default variant" />
              <Input variant="outline" placeholder="Outline variant" />
              <Input variant="ghost" placeholder="Ghost variant" />
              <Input variant="filled" placeholder="Filled variant" />
            </div>
          }
          code={`
<div className="space-y-4">
  <Input variant="default" placeholder="Default variant" />
  <Input variant="outline" placeholder="Outline variant" />
  <Input variant="ghost" placeholder="Ghost variant" />
  <Input variant="filled" placeholder="Filled variant" />
</div>
`}
        />

        <PreviewWrapper
          label="Sizes"
          variant="centered"
          preview={
            <div className="space-y-4">
              <Input size="sm" placeholder="Small input" />
              <Input size="default" placeholder="Default input" />
              <Input size="lg" placeholder="Large input" />
            </div>
          }
          code={`
<div className="space-y-4">
  <Input size="sm" placeholder="Small input" />
  <Input size="default" placeholder="Default input" />
  <Input size="lg" placeholder="Large input" />
</div>
`}
        />

        <PreviewWrapper
          label="States"
          variant="centered"
          preview={
            <div className="space-y-4">
              <Input placeholder="Normal state" />
              <Input disabled placeholder="Disabled state" />
              <Input error placeholder="Error state" />
            </div>
          }
          code={`
<div className="space-y-4">
  <Input placeholder="Normal state" />
  <Input disabled placeholder="Disabled state" />
  <Input error placeholder="Error state" />
</div>
`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Input Types",
        description:
          "Use the correct input type (email, password, number, etc.) for better user experience and validation.",
      },
      {
        title: "Provide Clear Labels",
        description:
          "Always pair inputs with descriptive labels to improve accessibility and usability.",
      },
      {
        title: "Use Placeholder Text Wisely",
        description:
          "Use placeholder text to provide examples or additional context, not as a replacement for labels.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overusing Variants",
        description:
          "Avoid mixing too many variants in the same form to maintain visual consistency.",
      },
      {
        title: "Missing Error States",
        description:
          "Don't forget to handle and display error states for form validation.",
      },
      {
        title: "Inconsistent Sizing",
        description:
          "Maintain consistent input sizes within the same form or section.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Input Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const inputProps = [
      {
        name: "variant",
        type: '"default" | "outline" | "ghost" | "filled"',
        defaultValue: '"default"',
        description: "The visual style variant of the input.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "The size of the input.",
      },
      {
        name: "error",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the input is in an error state.",
      },
      {
        name: "type",
        type: "string",
        defaultValue: '"text"',
        description: "The type of input (text, email, password, number, etc.).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the input.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "undefined",
        description: "Placeholder text to display when the input is empty.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the input is disabled.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Input Props",
            props: inputProps,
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

export default InputPage;
