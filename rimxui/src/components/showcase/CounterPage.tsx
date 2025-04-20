import { CliTabs } from "../CliTabs/CliTab";
import CountdownTimer from "../Counter/counter";
import PreviewWrapper from "../PreviewWrapper";

function App() {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-countdown" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">
            Countdown Timer Component
          </h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            The Countdown Timer component is used to display a countdown to a
            specific date or time. It’s often used in scenarios such as event
            countdowns, sales timers, or any situation where you need to display
            the remaining time until a deadline or event.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To use the Countdown Timer component, ensure you have the required
            package installed and configure the necessary props, such as the
            target time, display format, and event handlers, to customize the
            timer's behavior to suit your project.
          </p>
        </section>

        <section id="#installation">
          <h1 className="text-h4 mb-6">Installation</h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/coutdown.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/coutdown.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/coutdown.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/coutdown.json",
            }}
          />
        </section>
        <PreviewWrapper
          label="Basic CountDown"
          variant="centered"
          preview={
            <div className="p-4">
              <CountdownTimer endTime={180} format="hh:mm:ss" />
            </div>
          }
          code={`
import { CountdownTimer } from "@/components/ui/countdowns"
function countdown () {
return (
  <div className="p-4">
    <CountdownTimer endTime={180} format="hh:mm:ss" />
  </div>
    )
  }
`}
        />
        <PreviewWrapper
          label="Countdown With Alert"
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
function countdown () {
return (
  <div className="p-4">
    <CountdownTimer
      endTime="2025-04-10T18:00:00Z"
      format="dd:hh:mm:ss"
      onEnd={() => alert("Time's up! 🎉")}
    />
  </div>
    )
  }
`}
        />
        <PreviewWrapper
          label="Countdown with custom class styling"
          variant="centered"
          preview={
            <div className="p-4">
              <CountdownTimer
                endTime="2025-05-01T12:00:00Z"
                format="dd:hh:mm:ss"
                className="text-2xl font-semibold"
              />
            </div>
          }
          code={`
import { CountdownTimer } from "@/components/ui/countdowns"
function countdown () {
return (
  <div className="p-4">
    <CountdownTimer
      endTime="2025-05-01T12:00:00Z"
      format="dd:hh:mm:ss"
      className="text-2xl font-semibold"
    />
  </div>
    )
  }
`}
        />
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
function countdown () {
return (
  <div className="rounded-lg border-red-500 border-2">
    <div className="bg-red-500 text-white p-4 text-center">
      <p>⏳ Sale ends in:</p>
      <CountdownTimer endTime={3600} format="hh:mm:ss" />
    </div>
  </div>
    )
  }
`}
        />
        <PreviewWrapper
          label="Countdown with some more custom class styling"
          variant="default"
          preview={
            <div className="">
              <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-2">
                  Payment will expire in:
                </h2>
                <CountdownTimer
                  endTime={900} // 15 minutes
                  format="hh:mm:ss"
                  className="text-red-600 text-2xl"
                />
              </div>
            </div>
          }
          code={`
import { CountdownTimer } from "@/components/ui/countdowns"
function countdown () {
return (
  <div className="">
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-2">
        Payment will expire in:
      </h2>
      <CountdownTimer
        endTime={900} // 15 minutes
        format="hh:mm:ss"
        className="text-red-600 text-2xl"
      />
    </div>
  </div>
    )
  }
`}
        />

        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">CountdownTimer Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">endTime</td>
                  <td className="p-2 border dark:border-zinc-700">
                    number | string
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The target time for the countdown (in seconds or as a string
                    in ISO 8601 format).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">format</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">
                    "hh:mm:ss"
                  </td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The format in which the countdown is displayed (options:
                    "hh:mm:ss", "dd:hh:mm:ss", etc.).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onEnd</td>
                  <td className="p-2 border dark:border-zinc-700">function</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    A callback function that is called when the countdown
                    reaches zero.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">className</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom CSS classes for additional styling of the countdown.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">children</td>
                  <td className="p-2 border dark:border-zinc-700">ReactNode</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The content inside the countdown component, such as custom
                    text or elements.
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
export default App;
