import {
  Heart,
  HeartOff,
  Bell,
  BellOff,
  UserPlus,
  UserCheck,
} from "lucide-react";
import MorphingButton from "../MorphedButton/Morphed";
import { CliTabs } from "@/components/ui/cli-tabs";
import PreviewWrapper from "../PreviewWrapper";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export default function ExampleButtons() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Morphing Button"
        description="A dynamic button component that smoothly transitions between different states, offering customizable properties for labels, icons, colors, and animations. Perfect for interactive actions like follow/unfollow, like/unlike, and subscribe/unsubscribe."
      />

      <section id="installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
          }}
        />
      </section>
    </div>
  );

  const renderBasicExamples = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Basic Examples</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          These examples demonstrate the basic usage of the MorphingButton
          component with different configurations.
        </p>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Follow Button with Icons"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-2 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Follow"
                morphedLabel="Following"
                initialIcon={UserPlus}
                morphedIcon={UserCheck}
                initialBgColor="bg-blue-600 hover:bg-blue-700"
                morphedBgColor="bg-green-500 hover:bg-green-600"
                width="w-32 sm:w-40"
                height="h-10 sm:h-12"
                iconSize={20}
              />
            </div>
          }
          code={`<MorphingButton
  initialLabel="Follow"
  morphedLabel="Following"
  initialIcon={UserPlus}
  morphedIcon={UserCheck}
  initialBgColor="bg-blue-600 hover:bg-blue-700"
  morphedBgColor="bg-green-500 hover:bg-green-600"
  width="w-32 sm:w-40"
  height="h-10 sm:h-12"
  iconSize={20}
/>`}
        />

        <PreviewWrapper
          label="Subscribe Button with Auto-Revert"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-4 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Subscribe"
                morphedLabel="Unsubscribe"
                initialIcon={Bell}
                morphedIcon={BellOff}
                initialBgColor="bg-purple-600 hover:bg-purple-700"
                morphedBgColor="bg-red-500 hover:bg-red-600"
                width="w-36 sm:w-44"
                height="h-10 sm:h-12"
                iconSize={18}
                duration={3000}
              />
            </div>
          }
          code={`<MorphingButton
  initialLabel="Subscribe"
  morphedLabel="Unsubscribe"
  initialIcon={Bell}
  morphedIcon={BellOff}
  initialBgColor="bg-purple-600 hover:bg-purple-700"
  morphedBgColor="bg-red-500 hover:bg-red-600"
  width="w-36 sm:w-44"
  height="h-10 sm:h-12"
  iconSize={18}
  duration={3000}
/>`}
        />
      </div>
    </div>
  );

  const renderAdvancedExamples = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Advanced Examples</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          These examples showcase more advanced features and customizations of
          the MorphingButton component.
        </p>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Like Button with No Tap Effect"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-4 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Like"
                morphedLabel="Liked"
                initialIcon={Heart}
                morphedIcon={HeartOff}
                initialBgColor="bg-pink-500 hover:bg-pink-600"
                morphedBgColor="bg-gray-500 hover:bg-gray-600"
                width="w-28 sm:w-36"
                height="h-10"
                disableTapEffect={true}
              />
            </div>
          }
          code={`<MorphingButton
  initialLabel="Like"
  morphedLabel="Liked"
  initialIcon={Heart}
  morphedIcon={HeartOff}
  initialBgColor="bg-pink-500 hover:bg-pink-600"
  morphedBgColor="bg-gray-500 hover:bg-gray-600"
  width="w-28 sm:w-36"
  height="h-10"
  disableTapEffect={true}
/>`}
        />

        <PreviewWrapper
          label="Emoji Button"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-4 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Like"
                morphedLabel="Unlike"
                initialContent="❤️"
                morphedContent="💔"
                initialBgColor="bg-red-500 hover:bg-red-600"
                morphedBgColor="bg-gray-600 hover:bg-gray-700"
                width="w-32"
                height="h-10"
              />
            </div>
          }
          code={`<MorphingButton
  initialLabel="Like"
  morphedLabel="Unlike"
  initialContent="❤️"
  morphedContent="💔"
  initialBgColor="bg-red-500 hover:bg-red-600"
  morphedBgColor="bg-gray-600 hover:bg-gray-700"
  width="w-32"
  height="h-10"
/>`}
        />

        <PreviewWrapper
          label="Custom JSX Button"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-4 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Thumbs Up"
                morphedLabel="Thumbs Down"
                initialContent={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M7 10v12" />
                    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
                  </svg>
                }
                morphedContent={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M17 14V2" />
                    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z" />
                  </svg>
                }
                initialBgColor="bg-yellow-400 hover:bg-yellow-500"
                morphedBgColor="bg-blue-500 hover:bg-blue-600"
                width="w-40"
                height="h-12"
              />
            </div>
          }
          code={`<MorphingButton
  initialLabel="Thumbs Up"
  morphedLabel="Thumbs Down"
  initialContent={
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  }
  morphedContent={
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M17 14V2" />
      <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z" />
    </svg>
  }
  initialBgColor="bg-yellow-400 hover:bg-yellow-500"
  morphedBgColor="bg-blue-500 hover:bg-blue-600"
  width="w-40"
  height="h-12"
/>`}
        />

        <PreviewWrapper
          label="Force Morph Button"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-4 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Pending"
                morphedLabel="Confirmed"
                initialContent="⏳"
                morphedContent="✅"
                forceMorph={true}
                width="w-36"
                height="h-10"
                initialBgColor="bg-orange-400"
                morphedBgColor="bg-green-600"
              />
            </div>
          }
          code={`<MorphingButton
  initialLabel="Pending"
  morphedLabel="Confirmed"
  initialContent="⏳"
  morphedContent="✅"
  forceMorph={true}
  width="w-36"
  height="h-10"
  initialBgColor="bg-orange-400"
  morphedBgColor="bg-green-600"
/>`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Clear Labels",
        description:
          "Choose clear and concise labels that accurately describe the action and its morphed state.",
      },
      {
        title: "Consistent Iconography",
        description:
          "Use icons that are visually related and maintain consistent sizing and positioning.",
      },
      {
        title: "Meaningful Colors",
        description:
          "Use colors that convey meaning and maintain good contrast in both states.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overly Complex Animations",
        description:
          "Avoid using too many animations or transitions that might distract from the main action.",
      },
      {
        title: "Unclear State Changes",
        description:
          "Don't use ambiguous labels or icons that don't clearly indicate the state change.",
      },
      {
        title: "Inconsistent Sizing",
        description:
          "Avoid significant size changes between states that might cause layout shifts.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="MorphingButton Guidelines"
        description="Following these guidelines will help create consistent and effective morphing buttons across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const morphingButtonProps = [
      {
        name: "initialLabel",
        type: "string",
        defaultValue: "—",
        description: "The label text shown in the initial state.",
      },
      {
        name: "morphedLabel",
        type: "string",
        defaultValue: "—",
        description: "The label text shown in the morphed state.",
      },
      {
        name: "initialIcon",
        type: "React.ElementType",
        defaultValue: "—",
        description: "Icon component for the initial state.",
      },
      {
        name: "morphedIcon",
        type: "React.ElementType",
        defaultValue: "—",
        description: "Icon component for the morphed state.",
      },
      {
        name: "initialContent",
        type: "React.ReactNode",
        defaultValue: "—",
        description:
          "Custom content for the initial state (overrides initialIcon).",
      },
      {
        name: "morphedContent",
        type: "React.ReactNode",
        defaultValue: "—",
        description:
          "Custom content for the morphed state (overrides morphedIcon).",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "—",
        description:
          "Duration in milliseconds before auto-reverting to initial state.",
      },
      {
        name: "onClick",
        type: "() => void",
        defaultValue: "—",
        description: "Callback function when the button is clicked.",
      },
      {
        name: "onMorphStart",
        type: "() => void",
        defaultValue: "—",
        description: "Callback function when morphing starts.",
      },
      {
        name: "onMorphEnd",
        type: "() => void",
        defaultValue: "—",
        description: "Callback function when morphing ends.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "''",
        description: "Additional CSS classes to apply to the button.",
      },
      {
        name: "width",
        type: "string",
        defaultValue: "w-40",
        description: "Tailwind class for button width.",
      },
      {
        name: "height",
        type: "string",
        defaultValue: "h-12",
        description: "Tailwind class for button height.",
      },
      {
        name: "padding",
        type: "string",
        defaultValue: "px-4 py-3",
        description: "Tailwind class for button padding.",
      },
      {
        name: "iconSize",
        type: "number",
        defaultValue: "18",
        description: "Size of icons in pixels.",
      },
      {
        name: "transitionDuration",
        type: "number",
        defaultValue: "0.3",
        description: "Duration of the morphing animation in seconds.",
      },
      {
        name: "morphOnClick",
        type: "boolean",
        defaultValue: "true",
        description: "Whether to morph on click.",
      },
      {
        name: "forceMorph",
        type: "boolean",
        defaultValue: "false",
        description: "Force the button to stay in morphed state.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Whether the button is disabled.",
      },
      {
        name: "initialBgColor",
        type: "string",
        defaultValue: "bg-blue-600 hover:bg-blue-700",
        description: "Tailwind class for initial background color.",
      },
      {
        name: "morphedBgColor",
        type: "string",
        defaultValue: "bg-green-500 hover:bg-green-600",
        description: "Tailwind class for morphed background color.",
      },
      {
        name: "initialTextColor",
        type: "string",
        defaultValue: "text-white",
        description: "Tailwind class for initial text color.",
      },
      {
        name: "morphedTextColor",
        type: "string",
        defaultValue: "text-white",
        description: "Tailwind class for morphed text color.",
      },
      {
        name: "disableTapEffect",
        type: "boolean",
        defaultValue: "false",
        description: "Disable the tap animation effect.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "MorphingButton Props",
            props: morphingButtonProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderBasicExamples()}
      {renderAdvancedExamples()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
}
