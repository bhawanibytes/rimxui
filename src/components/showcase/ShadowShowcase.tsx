import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const shadowVariants = [
  {
    name: "Shadow 1",
    class: "shadow-shadow-1",
    description: "Subtle shadow for small elements",
  },
  {
    name: "Shadow 2",
    class: "shadow-shadow-2",
    description: "Medium shadow for interactive elements",
  },
  {
    name: "Shadow 3",
    class: "shadow-shadow-3",
    description: "Prominent shadow for floating elements",
  },
  {
    name: "Shadow 4",
    class: "shadow-shadow-4",
    description: "Strong shadow for modals and popovers",
  },
  {
    name: "Shadow 5",
    class: "shadow-shadow-5",
    description: "Extra strong shadow for elevated content",
  },
  {
    name: "Shadow 6",
    class: "shadow-shadow-6",
    description: "Maximum elevation shadow",
  },
];

const ShadowPreview = () => {
  return (
    <div className="grid grid-cols-2 gap-8 w-full">
      {shadowVariants.map((shadow) => (
        <div key={shadow.name} className="flex flex-col gap-4">
          <div
            className={`w-full h-32 bg-white dark:bg-neutral-900 rounded-lg ${shadow.class} flex items-center justify-center`}
          >
            <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {shadow.name}
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              {shadow.name}
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {shadow.description}
            </p>
            <p className="text-sm font-mono text-neutral-500 dark:text-neutral-400">
              {shadow.class}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

const shadowCode = `// Example usage of shadows
<div className="shadow-shadow-1">Shadow 1</div>
<div className="shadow-shadow-2">Shadow 2</div>
<div className="shadow-shadow-3">Shadow 3</div>
<div className="shadow-shadow-4">Shadow 4</div>
<div className="shadow-shadow-5">Shadow 5</div>
<div className="shadow-shadow-6">Shadow 6</div>`;

export const ShadowShowcase = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Shadows"
        description="Our shadow system provides a consistent way to add depth and elevation to your UI elements. Built on top of Tailwind CSS, these shadow utilities help create visual hierarchy and improve the overall user experience."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/shadows.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/shadows.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/shadows.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/shadows.json",
          }}
        />
      </section>

      <PreviewWrapper
        label="Shadow Examples"
        preview={<ShadowPreview />}
        code={shadowCode}
        variant="default"
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Elevation",
        description:
          "Choose shadow levels that match the importance and interaction state of elements. Higher elevation should be used for more important or interactive elements.",
      },
      {
        title: "Maintain Consistency",
        description:
          "Use the same shadow level for similar types of elements across your application to maintain visual consistency.",
      },
      {
        title: "Consider Context",
        description:
          "Adjust shadow intensity based on the background color and surrounding elements to ensure proper contrast and visibility.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overuse of Shadows",
        description:
          "Avoid using too many different shadow levels in a single view as it can create visual noise and confusion.",
      },
      {
        title: "Inconsistent Application",
        description:
          "Don't use different shadow levels for similar elements as it can break visual hierarchy and consistency.",
      },
      {
        title: "Excessive Elevation",
        description:
          "Avoid using the highest shadow levels (Shadow 5-6) for small or unimportant elements as it can create visual imbalance.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Shadow Guidelines"
        description="Following these guidelines will help maintain a consistent and effective use of shadows in your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const shadowProps = [
      {
        name: "shadow-shadow-1",
        type: "string",
        defaultValue: "undefined",
        description: "Subtle shadow for small elements like cards and buttons.",
      },
      {
        name: "shadow-shadow-2",
        type: "string",
        defaultValue: "undefined",
        description:
          "Medium shadow for interactive elements like dropdowns and tooltips.",
      },
      {
        name: "shadow-shadow-3",
        type: "string",
        defaultValue: "undefined",
        description:
          "Prominent shadow for floating elements like modals and popovers.",
      },
      {
        name: "shadow-shadow-4",
        type: "string",
        defaultValue: "undefined",
        description:
          "Strong shadow for elevated content like sidebars and navigation.",
      },
      {
        name: "shadow-shadow-5",
        type: "string",
        defaultValue: "undefined",
        description:
          "Extra strong shadow for highly elevated content like dialogs.",
      },
      {
        name: "shadow-shadow-6",
        type: "string",
        defaultValue: "undefined",
        description:
          "Maximum elevation shadow for the most prominent elements.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Shadow Classes",
            props: shadowProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
};

export default ShadowShowcase;
