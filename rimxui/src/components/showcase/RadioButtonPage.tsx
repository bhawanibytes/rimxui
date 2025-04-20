import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/RadioButton/RadioButton";
import { Label } from "@/components/Label/Label";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const RadioButtonPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Radio Group"
        description="A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time. Radio groups are used when users need to select a single option from a set of mutually exclusive choices."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/radio-button.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/radio-button.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/radio-button.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/radio-button.json",
          }}
        />
      </section>
    </div>
  );

  const renderBasicExample = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Basic Example</h2>
        <p className="text-muted-foreground">
          A simple radio group with two options.
        </p>
      </div>
      <PreviewWrapper
        label="Basic Radio Group"
        variant="centered"
        preview={
          <div>
            <RadioGroup defaultValue="option-one">
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  variant={"default"}
                  value="option-one"
                  id="option-one"
                />
                <Label htmlFor="option-one">Option One</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  variant={"default"}
                  value="option-two"
                  id="option-two"
                />
                <Label htmlFor="option-two">Option Two</Label>
              </div>
            </RadioGroup>
          </div>
        }
        code={`
<div>
  <RadioGroup defaultValue="option-one">
    <div className="flex items-center space-x-2">
      <RadioGroupItem
        variant={"default"}
        value="option-one"
        id="option-one"
      />
      <Label htmlFor="option-one">Option One</Label>
    </div>
    <div className="flex items-center space-x-2">
      <RadioGroupItem
        variant={"default"}
        value="option-two"
        id="option-two"
      />
      <Label htmlFor="option-two">Option Two</Label>
    </div>
  </RadioGroup>
</div>
`}
      />
    </div>
  );

  const renderVariants = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Variants</h2>
        <p className="text-muted-foreground">
          Radio buttons come in different visual styles to match your design
          needs.
        </p>
      </div>
      <PreviewWrapper
        label="Radio Group Variants"
        variant="centered"
        preview={
          <div className="space-y-4">
            <RadioGroup defaultValue="default">
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  variant="default"
                  value="default"
                  id="default"
                />
                <Label htmlFor="default">Default</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  variant="outline"
                  value="outline"
                  id="outline"
                />
                <Label htmlFor="outline">Outline</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem variant="filled" value="filled" id="filled" />
                <Label htmlFor="filled">Filled</Label>
              </div>
            </RadioGroup>
          </div>
        }
        code={`
<div className="space-y-4">
  <RadioGroup defaultValue="default">
    <div className="flex items-center space-x-2">
      <RadioGroupItem variant="default" value="default" id="default" />
      <Label htmlFor="default">Default</Label>
    </div>
    <div className="flex items-center space-x-2">
      <RadioGroupItem variant="outline" value="outline" id="outline" />
      <Label htmlFor="outline">Outline</Label>
    </div>
    <div className="flex items-center space-x-2">
      <RadioGroupItem variant="filled" value="filled" id="filled" />
      <Label htmlFor="filled">Filled</Label>
    </div>
  </RadioGroup>
</div>
`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Labels",
        description:
          "Always provide clear, descriptive labels for each radio option to help users understand their choices.",
      },
      {
        title: "Logical Grouping",
        description:
          "Group related options together and use appropriate spacing to create visual hierarchy.",
      },
      {
        title: "Default Selection",
        description:
          "Consider providing a default selection when appropriate, but ensure it's a safe choice.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Too Many Options",
        description:
          "Avoid presenting too many radio options in a single group. Consider using a select component for more than 5-7 options.",
      },
      {
        title: "Nested Radio Groups",
        description:
          "Avoid nesting radio groups as it can confuse users about the relationship between options.",
      },
      {
        title: "Missing Labels",
        description:
          "Never use radio buttons without labels as it makes the interface inaccessible.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Radio Group Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const radioGroupProps = [
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        description:
          "The value of the radio item that should be checked when initially rendered.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        description: "The controlled value of the radio group.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        description: "Event handler called when the value changes.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "When true, prevents the user from interacting with the radio group.",
      },
      {
        name: "name",
        type: "string",
        defaultValue: "auto-generated",
        description:
          "The name of the group. Submitted with its owning form as part of a name/value pair.",
      },
      {
        name: "required",
        type: "boolean",
        defaultValue: "false",
        description:
          "When true, indicates that the user must select a value before the owning form can be submitted.",
      },
    ];

    const radioGroupItemProps = [
      {
        name: "variant",
        type: '"default" | "outline" | "filled"',
        defaultValue: '"default"',
        description: "The visual style variant of the radio button.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "required",
        description: "The value given as data when submitted with a name.",
      },
      {
        name: "id",
        type: "string",
        defaultValue: "required",
        description: "The unique identifier of the radio button.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description:
          "When true, prevents the user from interacting with the radio button.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "RadioGroup Props",
            props: radioGroupProps,
          },
          {
            title: "RadioGroupItem Props",
            props: radioGroupItemProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-2xl flex flex-col gap-3 mx-auto">
        {renderIntroduction()}
        {renderBasicExample()}
        {renderVariants()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
};

export default RadioButtonPage;
