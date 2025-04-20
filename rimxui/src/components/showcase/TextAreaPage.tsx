import { Label } from "../Label/Label";
import PreviewWrapper from "../PreviewWrapper";
import { Textarea } from "../TextArea/TextArea";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const TextAreaPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Text Area"
        description="A versatile text area component that supports multiple variants, sizes, and customization options. Perfect for forms, comments, and any place where users need to input longer text."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/inputform.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/inputform.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/inputform.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/inputform.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2} variant="default" size="xl">
          Examples
        </Typography>
        <Typography type="text" variant="secondary" size="md" className="mt-2">
          Explore different ways to use the TextArea component.
        </Typography>
      </div>

      <div className="grid gap-6">
        <PreviewWrapper
          label="Basic Textarea"
          variant="centered"
          preview={
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea placeholder="Enter your message" />
            </div>
          }
          code={`
<div className="space-y-2">
  <Label>Message</Label>
  <Textarea placeholder="Enter your message" />
</div>
`}
        />

        <PreviewWrapper
          label="Filled Variant"
          variant="centered"
          preview={
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                variant="filled"
                size="lg"
                placeholder="Enter your description"
              />
            </div>
          }
          code={`
<div className="space-y-2">
  <Label>Description</Label>
  <Textarea
    variant="filled"
    size="lg"
    placeholder="Enter your description"
  />
</div>
`}
        />

        <PreviewWrapper
          label="With Error State"
          variant="centered"
          preview={
            <div className="space-y-2">
              <Label>Feedback</Label>
              <Textarea
                error
                placeholder="Enter your feedback"
                className="resize-none"
              />
            </div>
          }
          code={`
<div className="space-y-2">
  <Label>Feedback</Label>
  <Textarea
    error
    placeholder="Enter your feedback"
    className="resize-none"
  />
</div>
`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Size",
        description:
          "Choose the right size variant based on the expected content length. Use 'lg' for longer text and 'sm' for shorter inputs.",
      },
      {
        title: "Clear Labels",
        description:
          "Always provide a clear label for the textarea to help users understand what information is expected.",
      },
      {
        title: "Resize Control",
        description:
          "Use the resize prop to control whether users can resize the textarea. Consider disabling resize for consistent UI.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overly Long Textareas",
        description:
          "Avoid making textareas too long as it can overwhelm users. Consider using a modal or separate page for very long content.",
      },
      {
        title: "Missing Labels",
        description:
          "Don't use textareas without labels as it makes the form less accessible and harder to understand.",
      },
      {
        title: "Inconsistent Styling",
        description:
          "Avoid mixing different variants and sizes in the same form unless there's a clear reason to do so.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="TextArea Guidelines"
        description="Following these guidelines will help create consistent and user-friendly text inputs across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const textareaProps = [
      {
        name: "variant",
        type: '"default" | "outline" | "ghost" | "filled"',
        defaultValue: '"default"',
        description: "The visual style variant of the textarea.",
      },
      {
        name: "size",
        type: '"default" | "sm" | "lg"',
        defaultValue: '"default"',
        description: "The size of the textarea.",
      },
      {
        name: "error",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the textarea is in an error state.",
      },
      {
        name: "resize",
        type: '"none" | "vertical" | "horizontal" | "both"',
        defaultValue: '"vertical"',
        description: "Controls whether and how the textarea can be resized.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the textarea.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "undefined",
        description: "Placeholder text to display when the textarea is empty.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the textarea is disabled.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        description: "The controlled value of the textarea.",
      },
      {
        name: "onChange",
        type: "(event: React.ChangeEvent<HTMLTextAreaElement>) => void",
        defaultValue: "undefined",
        description: "Callback fired when the value changes.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "TextArea Props",
            props: textareaProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-4xl flex flex-col gap-8 mx-auto">
        {renderIntroduction()}
        {renderExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
};

export default TextAreaPage;
