import Accordion from "../Acoordion/accordion";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const faqItems = [
  {
    title: "What is your return policy?",
    content:
      "We offer a 30-day return policy for all unused items in their original packaging.",
  },
  {
    title: "How long does shipping take?",
    content:
      "Shipping typically takes 3-5 business days depending on your location.",
  },
  {
    title: "Do you offer international shipping?",
    content:
      "Yes, we offer international shipping to select countries with additional charges.",
  },
  {
    title: "How can I track my order?",
    content:
      "Once your order is shipped, we will provide a tracking number via email.",
  },
];

const advancedItems = [
  {
    title: "Product Features",
    content: (
      <div className="space-y-4">
        <Typography>Key features include:</Typography>
        <ul className="list-disc pl-6">
          <li>High-quality materials</li>
          <li>Easy to use interface</li>
          <li>24/7 customer support</li>
        </ul>
      </div>
    ),
  },
  {
    title: "Technical Specifications",
    content: (
      <div className="space-y-4">
        <Typography>Product specifications:</Typography>
        <table className="min-w-full">
          <tbody>
            <tr>
              <td className="font-medium pr-4">Dimensions</td>
              <td>10 x 5 x 2 inches</td>
            </tr>
            <tr>
              <td className="font-medium pr-4">Weight</td>
              <td>1.5 lbs</td>
            </tr>
            <tr>
              <td className="font-medium pr-4">Material</td>
              <td>Premium aluminum</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
];

export default function AccordionPage() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Accordion"
        description="A versatile accordion component for displaying collapsible content panels. Perfect for FAQs, product details, or any section where toggling between content is required."
      />

      <section id="installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/accordion.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/accordion.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/accordion.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/accordion.json",
          }}
        />
      </section>

      <PreviewWrapper
        label="Basic Usage"
        preview={
          <Accordion
            items={faqItems}
            containerClass="bg-white dark:bg-neutral-900 p-4 rounded-lg border border-gray-200 dark:border-neutral-700"
            itemClass="mb-4 border border-gray-200 dark:border-neutral-700 rounded"
            titleClass="p-4 font-medium bg-gray-100 dark:bg-neutral-800 text-black dark:text-white cursor-pointer"
            contentClass="p-4 text-sm bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-300"
          />
        }
        code={`
import { Accordion } from "@/components/ui/accordion";

const faqItems = [
  {
    title: "What is your return policy?",
    content: "We offer a 30-day return policy for all unused items in their original packaging."
  },
  // ... more items
];

export function FAQSection() {
  return (
    <Accordion
      items={faqItems}
      containerClass="bg-white dark:bg-neutral-900 p-4 rounded-lg border border-gray-200 dark:border-neutral-700"
      itemClass="mb-4 border border-gray-200 dark:border-neutral-700 rounded"
      titleClass="p-4 font-medium bg-gray-100 dark:bg-neutral-800 text-black dark:text-white cursor-pointer"
      contentClass="p-4 text-sm bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-300"
    />
  );
}
        `}
        variant="default"
      />
    </div>
  );

  const renderAdvancedExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Advanced Examples
        </Typography>
        <Typography>
          The Accordion component supports complex content including React
          components, tables, and custom styling.
        </Typography>
      </div>

      <PreviewWrapper
        label="Complex Content"
        preview={
          <Accordion
            items={advancedItems}
            containerClass="bg-white dark:bg-neutral-900 p-4 rounded-lg border border-gray-200 dark:border-neutral-700"
            itemClass="mb-4 border border-gray-200 dark:border-neutral-700 rounded"
            titleClass="p-4 font-medium bg-gray-100 dark:bg-neutral-800 text-black dark:text-white cursor-pointer"
            contentClass="p-4 text-sm bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-300"
          />
        }
        code={`
const advancedItems = [
  {
    title: "Product Features",
    content: (
      <div className="space-y-4">
        <Typography>Key features include:</Typography>
        <ul className="list-disc pl-6">
          <li>High-quality materials</li>
          <li>Easy to use interface</li>
          <li>24/7 customer support</li>
        </ul>
      </div>
    )
  },
  // ... more items
];

<Accordion
  items={advancedItems}
  containerClass="bg-white dark:bg-neutral-900 p-4 rounded-lg border border-gray-200 dark:border-neutral-700"
  itemClass="mb-4 border border-gray-200 dark:border-neutral-700 rounded"
  titleClass="p-4 font-medium bg-gray-100 dark:bg-neutral-800 text-black dark:text-white cursor-pointer"
  contentClass="p-4 text-sm bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-300"
/>
        `}
        variant="default"
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Titles",
        description:
          "Use concise and descriptive titles that clearly indicate the content within each accordion item.",
      },
      {
        title: "Consistent Styling",
        description:
          "Maintain consistent styling across all accordion items for a cohesive look and feel.",
      },
      {
        title: "Accessibility",
        description:
          "Ensure proper ARIA attributes and keyboard navigation for better accessibility.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Nested Accordions",
        description:
          "Avoid nesting accordions within accordions as it can create a confusing user experience.",
      },
      {
        title: "Excessive Content",
        description:
          "Don't put too much content in a single accordion item. Consider breaking it into multiple items if needed.",
      },
      {
        title: "Inconsistent Behavior",
        description:
          "Avoid having some accordion items expand while others collapse, as it can be confusing for users.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Accordion Guidelines"
        description="Following these guidelines will help maintain consistency and improve user experience."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const accordionProps = [
      {
        name: "items",
        type: "Array<{ title: string; content: string | ReactNode }>",
        defaultValue: "required",
        description: "List of accordion items with a title and content.",
      },
      {
        name: "containerClass",
        type: "string",
        defaultValue: "undefined",
        description: "Class for the outer container of the accordion.",
      },
      {
        name: "itemClass",
        type: "string",
        defaultValue: "undefined",
        description: "Style for each individual accordion item box.",
      },
      {
        name: "titleClass",
        type: "string",
        defaultValue: "undefined",
        description: "Style for the clickable title of the accordion item.",
      },
      {
        name: "contentClass",
        type: "string",
        defaultValue: "undefined",
        description: "Class for the content section of the accordion item.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Accordion Props",
            props: accordionProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-white dark:bg-neutral-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-2xl flex flex-col gap-3 mx-auto">
        {renderIntroduction()}
        {renderAdvancedExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
}
