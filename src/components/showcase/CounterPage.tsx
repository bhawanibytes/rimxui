import { CliTabs } from "../CliTabs/CliTab";
import CountdownTimer from "../Counter/counter";
import PreviewWrapper from "../PreviewWrapper";
import { Typography } from "../Typography/Typography";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export default function CounterPage() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Countdown Timer"
        description="The Countdown Timer component is used to display a countdown to a specific date or time. It's often used in scenarios such as event countdowns, sales timers, or any situation where you need to display the remaining time until a deadline or event."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx rimxui@latest add http://rimxui.vercel.app/registry/countdown.json",
            npm: "npx rimxui@latest add http://rimxui.vercel.app/registry/countdown.json",
            bun: "bunx rimxui@latest add http://rimxui.vercel.app/registry/countdown.json",
            yarn: "yarn dlx rimxui@latest add http://rimxui.vercel.app/registry/countdown.json",
          }}
        />
      </section>

      <PreviewWrapper
        label="Basic Usage"
        variant="default"
        preview={
          <div className="space-y-4">
            <div className="p-4">
              <CountdownTimer endTime={180} format="hh:mm:ss" />
            </div>
            <div className="p-4">
              <CountdownTimer
                endTime="2025-04-10T18:00:00Z"
                format="dd:hh:mm:ss"
                onEnd={() => alert("Time's up! 🎉")}
              />
            </div>
          </div>
        }
        code={`
import { CountdownTimer } from "@/components/ui/countdowns"

function countdown() {
  return (
    <div className="p-4">
      <CountdownTimer endTime={180} format="hh:mm:ss" />
    </div>
  );
}

function dateCountdown() {
  return (
    <div className="p-4">
      <CountdownTimer
        endTime="2025-04-10T18:00:00Z"
        format="dd:hh:mm:ss"
        onEnd={() => alert("Time's up! 🎉")}
      />
    </div>
  );
}
`}
      />
    </div>
  );

  const renderBasicExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Basic Examples
        </Typography>
        <Typography>
          Countdown timers can be used in various ways to display time remaining
          for different purposes.
        </Typography>
      </div>

      <PreviewWrapper
        label="Simple Countdown"
        variant="centered"
        preview={
          <div className="p-4">
            <CountdownTimer endTime={180} format="hh:mm:ss" />
          </div>
        }
        code={`
import { CountdownTimer } from "@/components/ui/countdowns"

function countdown() {
  return (
    <div className="p-4">
      <CountdownTimer endTime={180} format="hh:mm:ss" />
    </div>
  );
}
`}
      />

      <PreviewWrapper
        label="Date-based Countdown"
        variant="centered"
        preview={
          <div className="p-4">
            <CountdownTimer
              endTime="2025-04-10T18:00:00Z"
              format="dd:hh:mm:ss"
              onEnd={() => alert("Time's up! 🎉")}
            />
          </div>
        }
        code={`
import { CountdownTimer } from "@/components/ui/countdowns"

function countdown() {
  return (
    <div className="p-4">
      <CountdownTimer
        endTime="2025-04-10T18:00:00Z"
        format="dd:hh:mm:ss"
        onEnd={() => alert("Time's up! 🎉")}
      />
    </div>
  );
}
`}
      />
    </div>
  );

  const renderStyledExamples = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Styled Examples
        </Typography>
        <Typography>
          Countdown timers can be styled to match your application's design
          system and context.
        </Typography>
      </div>

      <PreviewWrapper
        label="Sales Countdown"
        variant="default"
        preview={
          <div className="rounded-lg border-red-500 border-2">
            <div className="bg-red-500 text-white p-4 text-center">
              <p>⏳ Sale ends in:</p>
              <CountdownTimer endTime={3600} format="hh:mm:ss" />
            </div>
          </div>
        }
        code={`
import { CountdownTimer } from "@/components/ui/countdowns"

function salesCountdown() {
  return (
    <div className="rounded-lg border-red-500 border-2">
      <div className="bg-red-500 text-white p-4 text-center">
        <p>⏳ Sale ends in:</p>
        <CountdownTimer endTime={3600} format="hh:mm:ss" />
      </div>
    </div>
  );
}
`}
      />

      <PreviewWrapper
        label="Payment Expiry Countdown"
        variant="default"
        preview={
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">Payment will expire in:</h2>
            <CountdownTimer
              endTime={900} // 15 minutes
              format="hh:mm:ss"
              className="text-red-600 text-2xl"
            />
          </div>
        }
        code={`
import { CountdownTimer } from "@/components/ui/countdowns"

function paymentCountdown() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Payment will expire in:</h2>
      <CountdownTimer
        endTime={900} // 15 minutes
        format="hh:mm:ss"
        className="text-red-600 text-2xl"
      />
    </div>
  );
}
`}
      />

      <PreviewWrapper
        label="Event Countdown"
        variant="default"
        preview={
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Next Event Starts In:</h2>
            <CountdownTimer
              endTime="2024-12-31T23:59:59Z"
              format="dd:hh:mm:ss"
              className="text-3xl font-mono"
            />
          </div>
        }
        code={`
import { CountdownTimer } from "@/components/ui/countdowns"

function eventCountdown() {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-lg text-white">
      <h2 className="text-2xl font-bold mb-4">Next Event Starts In:</h2>
      <CountdownTimer
        endTime="2024-12-31T23:59:59Z"
        format="dd:hh:mm:ss"
        className="text-3xl font-mono"
      />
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
        title: "Choose Appropriate Format",
        description:
          "Select a format that matches the context (e.g., 'hh:mm:ss' for short durations, 'dd:hh:mm:ss' for longer periods).",
      },
      {
        title: "Provide Clear Context",
        description:
          "Always include descriptive text to explain what the countdown represents (e.g., 'Sale ends in:', 'Payment expires in:').",
      },
      {
        title: "Use Appropriate Styling",
        description:
          "Style the countdown to match the urgency and context (e.g., red for expiring payments, prominent for sales).",
      },
      {
        title: "Handle Time Zones",
        description:
          "When using date-based countdowns, ensure proper timezone handling to avoid confusion.",
      },
      {
        title: "Provide End Actions",
        description:
          "Use the onEnd callback to handle what happens when the countdown reaches zero.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Unclear Purpose",
        description:
          "Don't show countdowns without clear context about what they represent.",
      },
      {
        title: "Inconsistent Updates",
        description:
          "Avoid countdowns that don't update smoothly or have inconsistent timing.",
      },
      {
        title: "Overuse",
        description:
          "Don't use countdowns for non-time-sensitive information as it can create unnecessary urgency.",
      },
      {
        title: "Incorrect Time Formats",
        description:
          "Avoid using inappropriate time formats for the duration (e.g., showing days for a 5-minute countdown).",
      },
      {
        title: "Missing Error Handling",
        description:
          "Don't forget to handle cases where the end time is in the past or invalid.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Countdown Timer Guidelines"
        description="Following these guidelines will help maintain consistency and usability across your application."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const countdownProps = [
      {
        name: "endTime",
        type: "number | string",
        defaultValue: "required",
        description:
          "The target time for the countdown. Can be either:\n- A number representing seconds from now\n- A string in ISO 8601 format (e.g., '2024-12-31T23:59:59Z')",
      },
      {
        name: "format",
        type: "string",
        defaultValue: '"hh:mm:ss"',
        description:
          "The format in which the countdown is displayed. Available options:\n- 'hh:mm:ss' for hours, minutes, seconds\n- 'dd:hh:mm:ss' for days, hours, minutes, seconds\n- 'mm:ss' for minutes and seconds only",
      },
      {
        name: "onEnd",
        type: "() => void",
        defaultValue: "undefined",
        description:
          "Callback function called when the countdown reaches zero. Useful for triggering actions like showing a message or redirecting.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        description:
          "Additional CSS classes to apply to the countdown timer. Useful for custom styling and theming.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "undefined",
        description:
          "Additional content to display alongside the countdown timer. Useful for adding labels or supplementary information.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "CountdownTimer Props",
            props: countdownProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderBasicExamples()}
      {renderStyledExamples()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
}
