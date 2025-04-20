import { useState } from "react";
import Chip from "../Chips/chips";
import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export default function FullChipExample() {
  const [selectedTags, setSelectedTags] = useState([
    "React",
    "Tailwind",
    "Framer",
  ]);

  const handleDismiss = (tag: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tag));
  };

  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Chips"
        description="Chips are compact elements used for displaying small pieces of information, such as tags, labels, or categories. They are commonly used in forms, filters, and tag systems. Chips can be interactive, clickable, or dismissible, offering a sleek way to display content in your UI."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/chips.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/chips.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/chips.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/chips.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Basic Examples
        </Typography>
        <Typography>
          Chips can be used in various ways to display tags, categories, or other small pieces of information.
        </Typography>
      </div>

      <PreviewWrapper
        label="Selected Tags"
        variant="centered"
        preview={
          <div className="flex flex-wrap gap-3">
            {selectedTags.map((tag) => (
              <Chip
                key={tag}
                color="gray"
                variant="outlined"
                dismissable
                onDismiss={() => handleDismiss(tag)}
              >
                {tag}
              </Chip>
            ))}
          </div>
        }
        code={`
import { Chip } from "@/components/ui/chips"

const [selectedTags, setSelectedTags] = useState([
  "React",
  "Tailwind",
  "Framer",
]);

const handleDismiss = (tag: string) => {
  setSelectedTags((prev) => prev.filter((t) => t !== tag));
};

function selectedChips() {
  return (
    <div className="flex flex-wrap gap-3">
      {selectedTags.map((tag) => (
        <Chip
          key={tag}
          color="gray"
          variant="outlined"
          dismissable
          onDismiss={() => handleDismiss(tag)}
        >
          {tag}
        </Chip>
      ))}
    </div>
  );
}
`}
      />

      <div>
        <Typography type="heading" level={2}>
          Color Variants
        </Typography>
        <Typography>
          Chips come in different color variants to match your application's design system.
        </Typography>
      </div>

      <PreviewWrapper
        label="Primary Color Chips"
        variant="centered"
        preview={
          <div className="flex flex-wrap gap-3">
            <Chip
              color="primary"
              variant="filled"
              dismissable
              onDismiss={() => alert("Primary Filled Dismissed")}
              className="p-2"
            >
              Primary Filled
            </Chip>
            <Chip
              color="primary"
              variant="outlined"
              dismissable
              onDismiss={() => alert("Primary Outlined Dismissed")}
              className="p-2"
            >
              Primary Outlined
            </Chip>
            <Chip
              color="primary"
              variant="soft"
              dismissable
              onDismiss={() => alert("Primary Soft Dismissed")}
              className="p-2"
            >
              Primary Soft
            </Chip>
          </div>
        }
        code={`
import { Chip } from "@/components/ui/chips"

function primaryChips() {
  return (
    <div className="flex flex-wrap gap-3">
      <Chip
        color="primary"
        variant="filled"
        dismissable
        onDismiss={() => alert("Primary Filled Dismissed")}
        className="p-2"
      >
        Primary Filled
      </Chip>
      <Chip
        color="primary"
        variant="outlined"
        dismissable
        onDismiss={() => alert("Primary Outlined Dismissed")}
        className="p-2"
      >
        Primary Outlined
      </Chip>
      <Chip
        color="primary"
        variant="soft"
        dismissable
        onDismiss={() => alert("Primary Soft Dismissed")}
        className="p-2"
      >
        Primary Soft
      </Chip>
    </div>
  );
}
`}
      />

      <PreviewWrapper
        label="Secondary Color Chips"
        variant="centered"
        preview={
          <div className="flex flex-wrap gap-3">
            <Chip
              color="secondary"
              variant="filled"
              dismissable
              onDismiss={() => alert("Secondary Filled Dismissed")}
              className="p-2"
            >
              Secondary Filled
            </Chip>
            <Chip
              color="secondary"
              variant="outlined"
              dismissable
              onDismiss={() => alert("Secondary Outlined Dismissed")}
              className="p-2"
            >
              Secondary Outlined
            </Chip>
            <Chip
              color="secondary"
              variant="soft"
              dismissable
              onDismiss={() => alert("Secondary Soft Dismissed")}
              className="p-2"
            >
              Secondary Soft
            </Chip>
          </div>
        }
        code={`
import { Chip } from "@/components/ui/chips"

function secondaryChips() {
  return (
    <div className="flex flex-wrap gap-3">
      <Chip
        color="secondary"
        variant="filled"
        dismissable
        onDismiss={() => alert("Secondary Filled Dismissed")}
        className="p-2"
      >
        Secondary Filled
      </Chip>
      <Chip
        color="secondary"
        variant="outlined"
        dismissable
        onDismiss={() => alert("Secondary Outlined Dismissed")}
        className="p-2"
      >
        Secondary Outlined
      </Chip>
      <Chip
        color="secondary"
        variant="soft"
        dismissable
        onDismiss={() => alert("Secondary Soft Dismissed")}
        className="p-2"
      >
        Secondary Soft
      </Chip>
    </div>
  );
}
`}
      />

      <PreviewWrapper
        label="Danger Color Chips"
        variant="centered"
        preview={
          <div className="flex flex-wrap gap-3">
            <Chip
              color="danger"
              variant="filled"
              dismissable
              onDismiss={() => alert("Danger Filled Dismissed")}
              className="p-2"
            >
              Danger Filled
            </Chip>
            <Chip
              color="danger"
              variant="outlined"
              dismissable
              onDismiss={() => alert("Danger Outlined Dismissed")}
              className="p-2"
            >
              Danger Outlined
            </Chip>
            <Chip
              color="danger"
              variant="soft"
              dismissable
              onDismiss={() => alert("Danger Soft Dismissed")}
              className="p-2"
            >
              Danger Soft
            </Chip>
          </div>
        }
        code={`
import { Chip } from "@/components/ui/chips"

function dangerChips() {
  return (
    <div className="flex flex-wrap gap-3">
      <Chip
        color="danger"
        variant="filled"
        dismissable
        onDismiss={() => alert("Danger Filled Dismissed")}
        className="p-2"
      >
        Danger Filled
      </Chip>
      <Chip
        color="danger"
        variant="outlined"
        dismissable
        onDismiss={() => alert("Danger Outlined Dismissed")}
        className="p-2"
      >
        Danger Outlined
      </Chip>
      <Chip
        color="danger"
        variant="soft"
        dismissable
        onDismiss={() => alert("Danger Soft Dismissed")}
        className="p-2"
      >
        Danger Soft
      </Chip>
    </div>
  );
}
`}
      />

      <PreviewWrapper
        label="Non-dismissible Chips"
        variant="centered"
        preview={
          <div className="flex flex-wrap justify-center gap-3">
            <Chip color="primary" variant="filled" className="p-2">
              Non-dismissible Primary Filled
            </Chip>
            <Chip color="secondary" variant="outlined" className="p-2">
              Non-dismissible Secondary Outlined
            </Chip>
            <Chip color="danger" variant="soft" className="p-2">
              Non-dismissible Danger Soft
            </Chip>
          </div>
        }
        code={`
import { Chip } from "@/components/ui/chips"

function nonDismissibleChips() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Chip color="primary" variant="filled" className="p-2">
        Non-dismissible Primary Filled
      </Chip>
      <Chip color="secondary" variant="outlined" className="p-2">
        Non-dismissible Secondary Outlined
      </Chip>
      <Chip color="danger" variant="soft" className="p-2">
        Non-dismissible Danger Soft
      </Chip>
    </div>
  );
}
`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Colors",
        description:
          "Choose colors that match your application's design system and convey the right meaning (e.g., danger for errors, primary for main actions).",
      },
      {
        title: "Keep Content Concise",
        description:
          "Chips should contain short, clear text that's easy to scan and understand at a glance.",
      },
      {
        title: "Use Dismissible Chips Wisely",
        description:
          "Only make chips dismissible when users need to remove them, such as in filter or tag systems.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overcrowding",
        description:
          "Avoid using too many chips in a small space as it can make the interface cluttered and hard to read.",
      },
      {
        title: "Inconsistent Styling",
        description:
          "Don't mix different variants and colors without a clear purpose as it can confuse users.",
      },
      {
        title: "Long Text",
        description:
          "Avoid using long text in chips as they are meant to be compact and scannable.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Chip Guidelines"
        description="Following these guidelines will help maintain consistency and usability across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const chipProps = [
      {
        name: "color",
        type: '"primary" | "secondary" | "danger" | "gray"',
        defaultValue: '"primary"',
        description: "Specifies the color of the chip.",
      },
      {
        name: "variant",
        type: '"filled" | "outlined" | "soft"',
        defaultValue: '"filled"',
        description: "Defines the visual style of the chip.",
      },
      {
        name: "dismissable",
        type: "boolean",
        defaultValue: "false",
        description: "If true, the chip can be dismissed with an 'X' button.",
      },
      {
        name: "onDismiss",
        type: "() => void",
        defaultValue: "undefined",
        description: "Callback function called when the chip is dismissed.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the chip.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "required",
        description: "The content to be displayed within the chip.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Chip Props",
            props: chipProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto space-y-16">
        {renderIntroduction()}
        {renderExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
}
