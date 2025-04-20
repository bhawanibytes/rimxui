import { NotificationContainer } from "../ChatNotification/NotificationContainer";
import { notify } from "../ChatNotification/NotificationManager";
import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";
import { ShowcaseAPIReference, ShowcaseGuidelines, ShowcaseHeader } from "./common";

function NotificationPage() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Notification Component"
        description="Our Notification system provides a flexible and customizable way to display alerts and messages to users. Built with accessibility in mind, these components offer a consistent way to show success, error, warning, or informational messages across your application."
      />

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
    </div>
  );

  const renderBasicExamples = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Basic Examples</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Here are some basic examples of how to use the Notification component in different scenarios.
        </p>
      </div>

      <PreviewWrapper
        label="Success Notification"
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
              Show Success
            </button>
          </div>
        }
        code={`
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
  Show Success
</button>
`}
      />

      <PreviewWrapper
        label="Error Notification"
        variant="centered"
        preview={
          <div className="flex flex-col items-center justify-center gap-6 p-8">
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
          </div>
        }
        code={`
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
`}
      />

      <PreviewWrapper
        label="Info Notification"
        variant="centered"
        preview={
          <div className="flex flex-col items-center justify-center gap-6 p-8">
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
          </div>
        }
        code={`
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
`}
      />
    </div>
  );

  const renderAdvancedExamples = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Advanced Examples</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          These examples demonstrate more complex use cases and customization options.
        </p>
      </div>

      <PreviewWrapper
        label="Custom Duration"
        variant="centered"
        preview={
          <div className="flex flex-col items-center justify-center gap-6 p-8">
            <NotificationContainer />
            <button
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
              onClick={() =>
                notify({
                  title: "Custom Duration",
                  message: "This notification will stay for 8 seconds",
                  type: "info",
                  duration: 8000,
                })
              }
            >
              Show Long Notification
            </button>
          </div>
        }
        code={`
<NotificationContainer />
<button
  className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
  onClick={() =>
    notify({
      title: "Custom Duration",
      message: "This notification will stay for 8 seconds",
      type: "info",
      duration: 8000,
    })
  }
>
  Show Long Notification
</button>
`}
      />

      <PreviewWrapper
        label="With Callback"
        variant="centered"
        preview={
          <div className="flex flex-col items-center justify-center gap-6 p-8">
            <NotificationContainer />
            <button
              className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition"
              onClick={() =>
                notify({
                  title: "Callback Example",
                  message: "Check the console when this notification closes",
                  type: "warning",
                  duration: 4000,
                  onClose: () => console.log("Notification dismissed!"),
                })
              }
            >
              Show Notification with Callback
            </button>
          </div>
        }
        code={`
<NotificationContainer />
<button
  className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition"
  onClick={() =>
    notify({
      title: "Callback Example",
      message: "Check the console when this notification closes",
      type: "warning",
      duration: 4000,
      onClose: () => console.log("Notification dismissed!"),
    })
  }
>
  Show Notification with Callback
</button>
`}
      />
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Types",
        description:
          "Choose the notification type that best matches the message's importance and context (success, error, warning, or info).",
      },
      {
        title: "Keep Messages Concise",
        description:
          "Notifications should be brief and to the point. Avoid long messages that might overwhelm users.",
      },
      {
        title: "Use Appropriate Duration",
        description:
          "Set appropriate durations based on the importance of the message. Critical errors might need longer display times than simple success messages.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overuse of Notifications",
        description:
          "Avoid showing too many notifications at once or using them for non-essential information.",
      },
      {
        title: "Long Messages",
        description:
          "Don't use notifications for detailed information. Consider using modals or other components for complex messages.",
      },
      {
        title: "Inconsistent Types",
        description:
          "Don't mix up notification types. Keep the usage consistent across your application.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Notification Guidelines"
        description="Following these guidelines will help maintain consistency and improve user experience with notifications."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const notificationProps = [
      {
        name: "title",
        type: "string",
        defaultValue: "undefined",
        description: "The title displayed in the notification.",
      },
      {
        name: "message",
        type: "string",
        defaultValue: "undefined",
        description: "The message content of the notification.",
      },
      {
        name: "type",
        type: '"success" | "error" | "warning" | "info"',
        defaultValue: '"success"',
        description: "Defines the type of the notification.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "4000",
        description: "The duration for which the notification will stay visible (in milliseconds).",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "undefined",
        description: "A callback function that is triggered when the notification is dismissed.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: '""',
        description: "Custom CSS classes for styling the notification.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Notification Props",
            props: notificationProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto space-y-16">
        {renderIntroduction()}
        {renderBasicExamples()}
        {renderAdvancedExamples()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
}

export default NotificationPage;
