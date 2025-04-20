import { useToast } from "../Toasts/toast";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";

export const ToastPage = () => {
  const showToast = useToast();
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-toast" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Toast Component</h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            Toasts are small, non-intrusive notifications that inform users of
            specific events or actions. They typically appear as a temporary
            message on the screen and disappear after a short duration. They are
            useful for displaying success, error, info, or warning messages
            without interrupting the user's workflow.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To use the Toast component, ensure you have the necessary package
            installed and configure the available props to customize the toast's
            content, appearance, duration, and behavior according to your
            project's requirements.
          </p>
        </section>

        <section id="#installation">
          <h1 className="text-h4 mb-6">Installation</h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/toasts.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/toasts.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/toasts.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/toasts.json",
            }}
          />
        </section>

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

        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Toast Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">type</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">"success"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Specifies the type of toast (options: "success", "error",
                    "info", "warning").
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">duration</td>
                  <td className="p-2 border dark:border-zinc-700">number</td>
                  <td className="p-2 border dark:border-zinc-700">3000</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Defines how long the toast stays visible (in milliseconds).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">message</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The content or message to display inside the toast.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onClose</td>
                  <td className="p-2 border dark:border-zinc-700">function</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    A callback function that is called when the toast is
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
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
