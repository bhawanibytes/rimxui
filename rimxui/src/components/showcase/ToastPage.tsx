import { useToast } from "../Toasts/toast";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export const ToastPage = () => {
  const showToast = useToast();

  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Toast Component"
        description="Toasts are small, non-intrusive notifications that inform users of specific events or actions. They typically appear as a temporary message on the screen and disappear after a short duration. They are useful for displaying success, error, info, or warning messages without interrupting the user's workflow."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/toast.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/toast.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/toast.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/toast.json",
          }}
        />
      </section>
    </div>
  );

  const renderExamples = () => (
    <div className="space-y-8">
      <Typography type="heading" level={2}>
        Examples
      </Typography>

      <PreviewWrapper
        label="Success Toast"
        variant="centered"
        preview={
          <button
            className="px-4 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white transition-colors"
            onClick={() => showToast("this is a success toast!", "success")}
          >
            Success Toast
          </button>
        }
        code={`<button className="px-4 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white" onClick={() => showToast("this is a success toast!", "success")}>Success Toast</button>`}
      />

      <PreviewWrapper
        label="Error Toast"
        variant="centered"
        preview={
          <button
            className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white transition-colors"
            onClick={() => showToast("this is an error toast!", "error")}
          >
            Error Toast
          </button>
        }
        code={`<button className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white" onClick={() => showToast("this is an error toast!", "error")}>Error Toast</button>`}
      />

      <PreviewWrapper
        label="Info Toast"
        variant="centered"
        preview={
          <button
            className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors"
            onClick={() => showToast("this is an info toast!", "info")}
          >
            Info Toast
          </button>
        }
        code={`<button className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white" onClick={() => showToast("this is an info toast!", "info")}>Info Toast</button>`}
      />

      <PreviewWrapper
        label="Warning Toast"
        variant="centered"
        preview={
          <button
            className="px-4 py-2 rounded-md bg-yellow-400 hover:bg-yellow-500 text-black transition-colors"
            onClick={() => showToast("this is a warning toast!", "warning")}
          >
            Warning Toast
          </button>
        }
        code={`<button className="px-4 py-2 rounded-md bg-yellow-400 hover:bg-yellow-500 text-black" onClick={() => showToast("this is a warning toast!", "warning")}>Warning Toast</button>`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Toast Types",
        description:
          "Choose the toast type that best matches the message's importance and context (success, error, info, warning).",
      },
      {
        title: "Keep Messages Concise",
        description:
          "Toast messages should be brief and to the point, ideally no more than one or two lines.",
      },
      {
        title: "Use Appropriate Duration",
        description:
          "Set appropriate duration based on the message importance - longer for critical messages, shorter for less important ones.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overusing Toasts",
        description:
          "Avoid showing too many toasts in quick succession as it can overwhelm users.",
      },
      {
        title: "Long Messages",
        description:
          "Don't use toasts for long messages or complex information that requires user attention.",
      },
      {
        title: "Critical Information",
        description:
          "Don't rely solely on toasts for critical information that users must see and act upon.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Toast Guidelines"
        description="Following these guidelines will help maintain consistency and usability across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const toastProps = [
      {
        name: "message",
        type: "string",
        defaultValue: "required",
        description: "The content or message to display inside the toast.",
      },
      {
        name: "type",
        type: '"success" | "error" | "info" | "warning"',
        defaultValue: '"success"',
        description: "Specifies the type of toast.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "3000",
        description:
          "Defines how long the toast stays visible (in milliseconds).",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "undefined",
        description:
          "A callback function that is called when the toast is dismissed.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description: "Custom CSS classes for additional styling.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Toast Props",
            props: toastProps,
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
