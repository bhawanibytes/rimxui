import PreviewWrapper from "../PreviewWrapper";
import Button from "../ui/Button";
import { CliTabs } from "../CliTabs/CliTab";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const ButtonPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Button"
        description="The Button component is a fundamental UI element that triggers actions or events. It comes in various styles, sizes, and states to accommodate different use cases and user interactions."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/button.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/button.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/button.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/button.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="grid gap-6">
      <PreviewWrapper
        label="Button Variants"
        variant="centered"
        preview={
          <div className="flex flex-wrap items-center gap-4">
            <Button label="Default" />
            <Button variant="secondary" label="Secondary" />
            <Button variant="outline" label="Outline" />
            <Button variant="destructive" label="Destructive" />
            <Button variant="withIcon" icon="settings" label="Settings" />
            <Button variant="icon" icon="settings" />
          </div>
        }
        code={`
import { Button } from "@/components/ui/button"

function buttons () {
return (
  <div className="flex flex-wrap items-center gap-4">
    <Button label="Default" />
    <Button variant="secondary" label="Secondary" />
    <Button variant="outline" label="Outline" />
    <Button variant="destructive" label="Destructive" />
    <Button variant="withIcon" icon="settings" label="Settings" />
    <Button variant="icon" icon="settings" />
  </div>
  )
}
`}
      />

      <PreviewWrapper
        label="Button Sizes"
        variant="centered"
        preview={
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm" label="Small" />
            <Button size="md" label="Default" />
            <Button size="lg" label="Large" />
          </div>
        }
        code={`
import { Button } from "@/components/ui/button"

function buttons () {
return (
  <div className="flex flex-wrap items-center gap-4">
    <Button size="sm" label="Small" />
    <Button size="md" label="Default" />
    <Button size="lg" label="Large" />
  </div>
  )
`}
      />

      <PreviewWrapper
        label="With Icons"
        variant="centered"
        preview={
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="withIcon" icon="mail" label="Login with Email" />
            <Button
              variant="withIcon"
              icon="github"
              label="Login with Github"
            />
            <Button variant="withIcon" icon="settings" label="Settings" />
          </div>
        }
        code={`
import { Button } from "@/components/ui/button"
function buttons () {
return (
  <div className="flex flex-wrap items-center gap-4">
    <Button
    variant="withIcon"
    icon="mail"
    label="Login with Email"
    />
    <Button
    variant="withIcon"
    icon="github"
    label="Login with Github"
    />
    <Button variant="withIcon" icon="settings" label="Settings" />
  </div>
    )
  }
`}
      />

      <PreviewWrapper
        label="Icon Buttons"
        variant="centered"
        preview={
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="icon" icon="settings" />
            <Button variant="icon" icon="bell" />
            <Button variant="destructive" />
          </div>
        }
        code={`
import { Button } from "@/components/ui/button"

function buttons () {
return (
  <div className="flex flex-wrap items-center gap-4">
    <Button variant="icon" icon="settings" />
    <Button variant="icon" icon="bell" />
    <Button variant="destructive" />
  </div>
  )
}
`}
      />

      <PreviewWrapper
        label="Loading State"
        variant="centered"
        preview={
          <div className="flex flex-wrap items-center gap-4">
            <Button label="Disabled" />
            <Button variant="withIcon" icon="loader" label="Please wait" />
            <Button variant="outline" label="Outline disabled" />
          </div>
        }
        code={`
import { Button } from "@/components/ui/button"
function buttons () {
return (
  <div className="flex flex-wrap items-center gap-4">
    <Button label="Disabled" />
    <Button variant="withIcon" icon="loader" label="Please wait" />
    <Button variant="outline" label="Outline disabled" />
  </div>
  )
`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Variants",
        description:
          "Choose button variants that match the action's importance and context. Use primary for main actions, secondary for supporting actions, and destructive for dangerous operations.",
      },
      {
        title: "Consistent Sizing",
        description:
          "Maintain consistent button sizes across your application. Use larger buttons for primary actions and smaller ones for secondary actions.",
      },
      {
        title: "Clear Labels",
        description:
          "Use clear, action-oriented labels that describe what happens when the button is clicked.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overusing Icons",
        description:
          "Don't use icons without labels unless the icon is universally recognized and the action is clear.",
      },
      {
        title: "Inconsistent States",
        description:
          "Avoid inconsistent disabled and loading states. Ensure buttons clearly indicate their current state.",
      },
      {
        title: "Too Many Variants",
        description:
          "Don't create too many button variants as it can confuse users and make the UI inconsistent.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Button Guidelines"
        description="Following these guidelines will help maintain consistency and usability across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const buttonProps = [
      {
        name: "label",
        type: "string",
        defaultValue: '""',
        description: "Text to display inside the button.",
      },
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "destructive" | "withIcon" | "icon"',
        defaultValue: '"default"',
        description: "Defines the visual style of the button.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Controls the size of the button.",
      },
      {
        name: "icon",
        type: "string",
        defaultValue: "—",
        description:
          "Name of the icon to display (used with `withIcon` or `icon` variant).",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables the button and shows loading or inactive state.",
      },
      {
        name: "onClick",
        type: "() => void",
        defaultValue: "—",
        description: "Function to call when the button is clicked.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Button Props",
            props: buttonProps,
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
};

export default ButtonPage;
