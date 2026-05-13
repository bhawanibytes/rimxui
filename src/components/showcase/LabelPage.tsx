import { CliTabs } from "../CliTabs/CliTab.tsx";
import { Label } from "../Label/Label.tsx";
import PreviewWrapper from "../PreviewWrapper.tsx";
import { Typography } from "../Typography/Typography.tsx";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const LabelPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Label"
        description="Labels are essential UI elements that provide context and meaning to form controls and other interface elements. They help users understand what information is required and guide them through the interface."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/label.json",
          }}
        />
      </section>

      <PreviewWrapper
        label="Basic Usage"
        variant="centered"
        preview={
          <div className="px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
            <div className="max-w-2xl flex flex-col gap-3 mx-auto">
              <div>
                <Label>Email</Label>
              </div>

              <div>
                <Label required>Password</Label>
              </div>

              <div>
                <Label variant="destructive" className="mb-2">
                  Error Label
                </Label>
              </div>

              <div>
                <Label size="lg">Large Label</Label>
              </div>
            </div>
          </div>
        }
        code={`
import { Label } from "@/components/ui/Label"

function LabelExample() {
  return (
    <div className="flex flex-col gap-3">
      <Label>Email</Label>
      <Label required>Password</Label>
      <Label variant="destructive">Error Label</Label>
      <Label size="lg">Large Label</Label>
    </div>
  )
}
`}
      />
    </div>
  );

  const renderVariants = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Variants
        </Typography>
        <Typography>
          Labels come in different variants to suit various contexts and states.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Default Variant"
          preview={
            <div className="space-y-4">
              <Label>Default Label</Label>
              <Label required>Required Field</Label>
            </div>
          }
          code={`
<Label>Default Label</Label>
<Label required>Required Field</Label>
`}
          variant="default"
        />

        <PreviewWrapper
          label="Status Variants"
          preview={
            <div className="space-y-4">
              <Label variant="destructive">Error Message</Label>
              <Label variant="success">Success Message</Label>
              <Label variant="warning">Warning Message</Label>
              <Label variant="info">Info Message</Label>
            </div>
          }
          code={`
<Label variant="destructive">Error Message</Label>
<Label variant="success">Success Message</Label>
<Label variant="warning">Warning Message</Label>
<Label variant="info">Info Message</Label>
`}
          variant="default"
        />

        <PreviewWrapper
          label="Size Variants"
          preview={
            <div className="space-y-4">
              <Label size="sm">Small Label</Label>
              <Label>Default Label</Label>
              <Label size="lg">Large Label</Label>
            </div>
          }
          code={`
<Label size="sm">Small Label</Label>
<Label>Default Label</Label>
<Label size="lg">Large Label</Label>
`}
          variant="default"
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear and Concise",
        description:
          "Use clear, concise language that accurately describes the associated control or content.",
      },
      {
        title: "Required Fields",
        description:
          "Always indicate required fields with the required prop to maintain form accessibility.",
      },
      {
        title: "Consistent Styling",
        description:
          "Maintain consistent styling across your application by using the predefined variants.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overuse of Variants",
        description:
          "Avoid using too many different variants in a single form or section.",
      },
      {
        title: "Long Labels",
        description:
          "Don't use overly long labels that might break the layout or confuse users.",
      },
      {
        title: "Missing Labels",
        description:
          "Never omit labels for form controls as it reduces accessibility.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Label Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const labelProps = [
      {
        name: "variant",
        type: '"default" | "destructive" | "success" | "warning" | "info"',
        defaultValue: '"default"',
        description: "The visual style variant of the label.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg"',
        defaultValue: '"default"',
        description: "The size of the label text.",
      },
      {
        name: "required",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the associated field is required.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the label.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "required",
        description: "The content of the label.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Label Props",
            props: labelProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderVariants()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
};

export default LabelPage;
