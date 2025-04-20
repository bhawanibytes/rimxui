import { NotificationContainer } from "../ChatNotification/NotificationContainer";
import { notify } from "../ChatNotification/NotificationManager";
import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";

function NotificationPage() {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-notifications" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">
            Notification Component
          </h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            Notifications are used to alert users about important events or
            updates. They can be used for showing success, error, warning, or
            informational messages. Notifications can be displayed as toast
            notifications, banners, or modals.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To use the Notification component, make sure you have the necessary
            package installed, and configure the available props to manage how
            notifications appear, how long they stay, and their appearance based
            on different types like success, error, or warning.
          </p>
        </section>

        <section id="#installation">
          <h1 className="text-h4 mb-6">Installation</h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/notification.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/notification.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/notification.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/notification.json",
            }}
          />
        </section>

        {/* Notification System Preview */}
        <PreviewWrapper
          label="Notification Example"
          variant="centered"
          preview={
            <div className="flex flex-col items-center justify-center gap-6 p-8">
              <NotificationContainer />
              <button
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                onClick={() =>
                  notify({
                    title: "Success",
                    message: "You just triggered a notification!",
                    type: "success",
                    duration: 4000,
                  })
                }
              >
                Show Notification
              </button>
            </div>
          }
          code={`
// Notification Trigger Example
<NotificationContainer />
<button
className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
onClick={() =>
notify({
title: "Success",
message: "You just triggered a notification!",
type: "success",
duration: 4000,
})
}
>
Show Notification
</button>
`}
        />
        <PreviewWrapper
          label="Error Notification"
          variant="centered"
          preview={
            <>
              <NotificationContainer />
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                onClick={() =>
                  notify({
                    title: "Error",
                    message: "Something went wrong!",
                    type: "error",
                    duration: 4000,
                  })
                }
              >
                Show Error
              </button>
            </>
          }
          code={`
// Error Notification
<NotificationContainer />
<button onClick={() => notify({ title: "Error", message: "Something went wrong!", type: "error", duration: 4000 })}>
Show Error
</button>
`}
        />

        <PreviewWrapper
          label="Info Notification"
          variant="centered"
          preview={
            <>
              <NotificationContainer />
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                onClick={() =>
                  notify({
                    title: "Info",
                    message: "Here's some extra information.",
                    type: "info",
                    duration: 4000,
                  })
                }
              >
                Show Info
              </button>
            </>
          }
          code={`
// Info Notification
<NotificationContainer />
<button onClick={() => notify({ title: "Info", message: "Here's some extra information.", type: "info", duration: 4000 })}>
Show Info
</button>
`}
        />
        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Notification Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">title</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The title displayed in the notification.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">message</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The message content of the notification.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">type</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">success</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Defines the type of the notification: `"success"`,
                    `"error"`, `"info"`, `"warning"`.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">duration</td>
                  <td className="p-2 border dark:border-zinc-700">number</td>
                  <td className="p-2 border dark:border-zinc-700">4000</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The duration for which the notification will stay visible
                    (in milliseconds).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onDismiss</td>
                  <td className="p-2 border dark:border-zinc-700">function</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    A callback function that is triggered when the notification
                    is dismissed.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">className</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom CSS classes for styling the notification.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">children</td>
                  <td className="p-2 border dark:border-zinc-700">ReactNode</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The content inside the notification, usually text or icons.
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

export default NotificationPage;
