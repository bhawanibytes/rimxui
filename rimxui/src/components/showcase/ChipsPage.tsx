import { useState } from "react";
import Chip from "../Chips/chips";
import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";

export default function FullChipExample() {
  const [selectedTags, setSelectedTags] = useState([
    "React",
    "Tailwind",
    "Framer",
  ]);

  const handleDismiss = (tag: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tag));
  };

  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-chips" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Chips Component</h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            Chips are compact elements used for displaying small pieces of
            information, such as tags, labels, or categories. They are commonly
            used in forms, filters, and tag systems. Chips can be interactive,
            clickable, or dismissible, offering a sleek way to display content
            in your UI.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To use the Chips component, ensure you have the necessary package
            installed and configure the available props to customize their
            behavior and appearance as per your project needs.
          </p>
        </section>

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
  
function selectedChips () {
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
    )
  }
`}
        />

        <h2 className="text-xl font-semibold pt-6">Chip Variants</h2>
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
  
function primaryChips () {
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
    )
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
  
function secondaryChips () {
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
    )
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
  
function dangerChips () {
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
    )
  }
`}
        />
        <PreviewWrapper
          label="Gray Color Chips"
          variant="centered"
          preview={
            <div className="flex flex-wrap gap-3">
              <Chip
                color="gray"
                variant="filled"
                dismissable
                onDismiss={() => alert("Gray Filled Dismissed")}
                className="p-2"
              >
                Gray Filled
              </Chip>
              <Chip
                color="gray"
                variant="outlined"
                dismissable
                onDismiss={() => alert("Gray Outlined Dismissed")}
                className="p-2"
              >
                Gray Outlined
              </Chip>
              <Chip
                color="gray"
                variant="soft"
                dismissable
                onDismiss={() => alert("Gray Soft Dismissed")}
                className="p-2"
              >
                Gray Soft
              </Chip>
            </div>
          }
          code={`
import { Chip } from "@/components/ui/chips"
  
function grayChips () {
return (
  <div className="flex flex-wrap gap-3">
    <Chip
      color="gray"
      variant="filled"
      dismissable
      onDismiss={() => alert("Gray Filled Dismissed")}
      className="p-2"
    >
      Gray Filled
    </Chip>
    <Chip
      color="gray"
      variant="outlined"
      dismissable
      onDismiss={() => alert("Gray Outlined Dismissed")}
      className="p-2"
    >
      Gray Outlined
    </Chip>
    <Chip
      color="gray"
      variant="soft"
      dismissable
      onDismiss={() => alert("Gray Soft Dismissed")}
      className="p-2"
    >
      Gray Soft
    </Chip>
  </div>
    )
  }
`}
        />
        <PreviewWrapper
          label="Non-dismissible Color Chips"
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
  
function nonDismissibleChips () {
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
    )
  }
`}
        />
        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Chip Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">color</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">primary</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Specifies the color of the chip (options: "primary",
                    "secondary", "danger", "gray").
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">variant</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">filled</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Defines the style of the chip (options: "filled",
                    "outlined").
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    dismissable
                  </td>
                  <td className="p-2 border dark:border-zinc-700">boolean</td>
                  <td className="p-2 border dark:border-zinc-700">false</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    If true, the chip can be dismissed with an "X" button.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onDismiss</td>
                  <td className="p-2 border dark:border-zinc-700">function</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    A callback function that is called when the chip is
                    dismissed.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">className</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom CSS classes for additional styling.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">children</td>
                  <td className="p-2 border dark:border-zinc-700">ReactNode</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The content inside the chip, usually text or icons.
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
