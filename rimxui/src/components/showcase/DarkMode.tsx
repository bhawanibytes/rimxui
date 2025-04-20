import { CliTabs } from "../CliTabs/CliTab";
import DarkModeToggle from "../DarkMode/dark";
import PreviewWrapper from "../PreviewWrapper";

function DarkMode() {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-dark-mode" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Dark Mode Component</h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            Dark Mode is a feature that enables users to switch to a darker
            color scheme, reducing eye strain and improving battery life on OLED
            screens. It's a popular UI option that provides an alternative, more
            comfortable viewing experience, especially in low-light
            environments.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To implement Dark Mode, ensure that you have the necessary package
            installed and customize its behavior by configuring various options,
            such as toggle variants, custom icons, and color schemes. This will
            allow you to provide users with a seamless and interactive
            experience in your project.
          </p>
        </section>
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
        <PreviewWrapper
          label="Dark Mode Toggle - Icon Variant"
          variant="centered"
          preview={
            <div className="min-h-auto flex  items-center justify-center bg-white dark:bg-neutral-900 text-black dark:text-white">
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
          label="Dark Mode Toggle - Switch Variant"
          variant="centered"
          preview={<DarkModeToggle variant="switch" />}
          code={`
    <DarkModeToggle variant="switch" />
  `}
        />
        <PreviewWrapper
          label="Dark Mode Toggle - Text Variant"
          variant="centered"
          preview={<DarkModeToggle variant="text" />}
          code={`
    <DarkModeToggle variant="text" />
  `}
        />
        <PreviewWrapper
          label="Dark Mode Toggle - Icon Variant with Custom Icons"
          variant="centered"
          preview={
            <DarkModeToggle variant="icon" lightIcon="🔆" darkIcon="🌑" />
          }
          code={`
    <DarkModeToggle
      variant="icon"
      lightIcon="🔆" // Custom light mode icon
      darkIcon="🌑" // Custom dark mode icon
    />
  `}
        />

        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Dark Mode Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">variant</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">icon</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Defines the style of the Dark Mode toggle. Options:
                    `"icon"`, `"switch"`, `"text"`.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">lightIcon</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">"🔆"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The icon for light mode, used when `variant="icon"`.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">darkIcon</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">"🌑"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The icon for dark mode, used when `variant="icon"`.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onChange</td>
                  <td className="p-2 border dark:border-zinc-700">function</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    A callback function that is called when the dark mode state
                    changes.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">className</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom CSS classes for additional styling of the toggle.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">children</td>
                  <td className="p-2 border dark:border-zinc-700">ReactNode</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    The content inside the Dark Mode toggle, usually text or
                    icons.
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

export default DarkMode;
