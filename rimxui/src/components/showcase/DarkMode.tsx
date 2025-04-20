import { CliTabs } from "../CliTabs/CliTab";
import DarkModeToggle from "../DarkMode/dark";
import PreviewWrapper from "../PreviewWrapper";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

function DarkMode() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Dark Mode"
        description="The Dark Mode component provides a seamless way to implement theme switching in your application. It supports multiple variants and customization options to match your design system."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/dark-mode.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/dark-mode.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/dark-mode.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/dark-mode.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Examples</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          The Dark Mode component comes with multiple variants to suit different
          use cases and design preferences.
        </p>
      </div>

      <PreviewWrapper
        label="Icon Variant"
        variant="centered"
        preview={
          <div className="min-h-auto flex items-center justify-center bg-white dark:bg-neutral-900 text-black dark:text-white">
            <DarkModeToggle variant="icon" />
          </div>
        }
        code={`
<div className="min-h-auto flex items-center justify-center bg-white dark:bg-neutral-900 text-black dark:text-white">
  <DarkModeToggle variant="icon" />
</div>
        `}
      />

      <PreviewWrapper
        label="Switch Variant"
        variant="centered"
        preview={<DarkModeToggle variant="switch" />}
        code={`
<DarkModeToggle variant="switch" />
        `}
      />

      <PreviewWrapper
        label="Text Variant"
        variant="centered"
        preview={<DarkModeToggle variant="text" />}
        code={`
<DarkModeToggle variant="text" />
        `}
      />

      <PreviewWrapper
        label="Custom Icons"
        variant="centered"
        preview={<DarkModeToggle variant="icon" lightIcon="🔆" darkIcon="🌑" />}
        code={`
<DarkModeToggle
  variant="icon"
  lightIcon="🔆" // Custom light mode icon
  darkIcon="🌑" // Custom dark mode icon
/>
        `}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Consistent Placement",
        description:
          "Place the dark mode toggle in a consistent location across your application, typically in the header or navigation bar.",
      },
      {
        title: "Persist User Preference",
        description:
          "Save the user's dark mode preference in localStorage or a similar storage mechanism to maintain their choice across sessions.",
      },
      {
        title: "Smooth Transitions",
        description:
          "Use CSS transitions to smoothly animate between light and dark modes for a better user experience.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Forced Dark Mode",
        description:
          "Don't force dark mode on users. Always respect their system preferences or previous choices.",
      },
      {
        title: "Inconsistent Colors",
        description:
          "Avoid using hardcoded colors that don't adapt to the current theme. Use theme-aware color tokens instead.",
      },
      {
        title: "Flash of Wrong Theme",
        description:
          "Prevent the flash of wrong theme by implementing proper theme initialization and loading strategies.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Dark Mode Guidelines"
        description="Following these guidelines will help ensure a consistent and user-friendly dark mode implementation."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const darkModeProps = [
      {
        name: "variant",
        type: '"icon" | "switch" | "text"',
        defaultValue: '"icon"',
        description: "The visual style of the dark mode toggle.",
      },
      {
        name: "lightIcon",
        type: "string",
        defaultValue: '"🔆"',
        description:
          "Custom icon for light mode (used when variant is 'icon').",
      },
      {
        name: "darkIcon",
        type: "string",
        defaultValue: '"🌑"',
        description: "Custom icon for dark mode (used when variant is 'icon').",
      },
      {
        name: "onChange",
        type: "(isDark: boolean) => void",
        defaultValue: "undefined",
        description:
          "Callback function called when the dark mode state changes.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Additional CSS classes to apply to the toggle component.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "DarkModeToggle Props",
            props: darkModeProps,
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

export default DarkMode;
