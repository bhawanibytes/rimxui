import Accordion from "../Acoordion/accordion";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";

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

export default function AccordionPage() {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-accordion" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Accordion Component</h1>
          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            The{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              Accordion
            </code>{" "}
            component allows you to display collapsible content panels for
            presenting information in a compact way. It's perfect for FAQs,
            policies, or any section where toggling between content is required.
          </p>
          <p className="text-base text-gray-700 dark:text-gray-300">
            Each accordion item takes a{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              title
            </code>{" "}
            and{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              content
            </code>
            . You can fully customize the styles using Tailwind utility classes
            passed via props like <code>containerClass</code>,{" "}
            <code>itemClass</code>, <code>titleClass</code>, and{" "}
            <code>contentClass</code>.
          </p>
        </section>
        <section id="installation">
          <h1 className="text-2xl font-bold mb-6">Installation</h1>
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
          label="FAQ"
          variant="centered"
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

export function AccordionPage() {
  const faqItems = [...];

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
        />
        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Accordion Props</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-collapse border dark:border-zinc-700">
              <thead>
                <tr className="bg-gray-100 dark:bg-zinc-800">
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Prop
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Type
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Default
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Required
                  </th>
                  <th className="p-2 border dark:border-zinc-700 font-medium">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="p-2 border dark:border-zinc-700">items</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Array&lt;{`{ title: string; content: string }`}&gt;
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    List of accordion items with a title and content.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    containerClass
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Class for the outer container of the accordion.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">itemClass</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Style for each individual accordion item box.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    titleClass
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Style for the clickable title of the accordion item.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    contentClass
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Class for the content section of the accordion item.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
