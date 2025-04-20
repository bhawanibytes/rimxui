import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/Select/Select";
import { CliTabs } from "../CliTabs/CliTab";
import { useTheme } from "../DarkMode/ThemeProvider";
import PreviewWrapper from "../PreviewWrapper";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const SelectPage = () => {
  const { setIsDark, isDark } = useTheme();

  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Select"
        description="A form control that allows users to choose a single option from a dropdown list. The Select component provides a clean and accessible interface for selecting options, with support for keyboard navigation and screen readers."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/select.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/select.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/select.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/select.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Basic Usage</h2>
        <PreviewWrapper
          label="Basic Select"
          variant="centered"
          preview={
            <div className="max-w-2xl flex flex-col gap-3 mx-auto">
              <Select
                onValueChange={(value) => {
                  if (value.toLowerCase() === "dark") {
                    setIsDark(true);
                  }

                  if (value.toLowerCase() === "light") {
                    setIsDark(false);
                  }
                }}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
          }
          code={`
<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Select a theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="light">Light</SelectItem>
    <SelectItem value="dark">Dark</SelectItem>
    <SelectItem value="system">System</SelectItem>
  </SelectContent>
</Select>
`}
        />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Controlled Select</h2>
        <PreviewWrapper
          label="Controlled Select"
          variant="centered"
          preview={
            <div className="max-w-2xl flex flex-col gap-3 mx-auto">
              <Select
                value={isDark ? "dark" : "light"}
                onValueChange={(value) => {
                  if (value.toLowerCase() === "dark") {
                    setIsDark(true);
                  }

                  if (value.toLowerCase() === "light") {
                    setIsDark(false);
                  }
                }}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
          }
          code={`
<Select value="dark" onValueChange={(value) => console.log(value)}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Select a theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="light">Light</SelectItem>
    <SelectItem value="dark">Dark</SelectItem>
    <SelectItem value="system">System</SelectItem>
  </SelectContent>
</Select>
`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Clear Labels",
        description:
          "Always provide clear and descriptive labels for the select component and its options.",
      },
      {
        title: "Group Related Options",
        description:
          "When dealing with many options, consider grouping related items together for better organization.",
      },
      {
        title: "Provide Default Value",
        description:
          "Set a default value when there's a most common or recommended option.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Too Many Options",
        description:
          "Avoid having too many options in a single select dropdown. Consider using a searchable select or breaking options into groups.",
      },
      {
        title: "Unclear Placeholders",
        description:
          "Don't use ambiguous placeholder text. Make it clear what the user should select.",
      },
      {
        title: "Missing Keyboard Support",
        description:
          "Don't forget to test keyboard navigation and accessibility features.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Select Guidelines"
        description="Following these guidelines will help maintain consistency and accessibility across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const selectProps = [
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        description: "The controlled value of the select.",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        description: "The default value of the select when uncontrolled.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        description: "Event handler called when the value changes.",
      },
      {
        name: "name",
        type: "string",
        defaultValue: "undefined",
        description:
          "The name of the select. Submitted with its owning form as part of a name/value pair.",
      },
    ];

    const selectTriggerProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the trigger button.",
      },
    ];

    const selectValueProps = [
      {
        name: "placeholder",
        type: "string",
        defaultValue: "undefined",
        description: "The placeholder text to show when no value is selected.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the value display.",
      },
    ];

    const selectContentProps = [
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional CSS classes to apply to the content container.",
      },
    ];

    const selectItemProps = [
      {
        name: "value",
        type: "string",
        defaultValue: "required",
        description: "The value of the select item.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the item.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Select Props",
            props: selectProps,
          },
          {
            title: "SelectTrigger Props",
            props: selectTriggerProps,
          },
          {
            title: "SelectValue Props",
            props: selectValueProps,
          },
          {
            title: "SelectContent Props",
            props: selectContentProps,
          },
          {
            title: "SelectItem Props",
            props: selectItemProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderExamples()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
};

export default SelectPage;
