import PreviewWrapper from "../PreviewWrapper";
import Button from "../ui/Button";
import { CliTabs } from "../CliTabs/CliTab";

const ButtonPage = () => {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-breadcrumbs" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Breadcrumbs Component</h1>
          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            The{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              Breadcrumbs
            </code>{" "}
            component provides a visual representation of the user's current
            location within the site's hierarchy. It's commonly used in
            navigation systems to help users understand and traverse back
            through the structure of a website.
          </p>
          <p className="text-base text-gray-700 dark:text-gray-300">
            Each breadcrumb item accepts a{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              label
            </code>{" "}
            and an optional{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              href
            </code>
            . You can fully customize the appearance using Tailwind utility
            classes passed via props such as{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              separator
            </code>
            ,{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              itemClass
            </code>
            , and{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              activeClass
            </code>
            .
          </p>
        </section>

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

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Usage</h3>
          <PreviewWrapper
            label="Example"
            preview={<Button variant="default" size="md" label="Click me" />}
            code={`
import { Button } from "@/components/ui/button"

export function ButtonExample() {
  return (
    <Button variant="default" size="md" label="Click me" />
  )
}`}
          />
        </div>
        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Button Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">label</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Text to display inside the button.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">variant</td>
                  <td className="p-2 border dark:border-zinc-700">
                    "default" | "secondary" | "outline" | "destructive" |
                    "withIcon" | "icon"
                  </td>
                  <td className="p-2 border dark:border-zinc-700">"default"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Defines the visual style of the button.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">size</td>
                  <td className="p-2 border dark:border-zinc-700">
                    "sm" | "md" | "lg"
                  </td>
                  <td className="p-2 border dark:border-zinc-700">"md"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Controls the size of the button.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">icon</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Name of the icon to display (used with `withIcon` or `icon`
                    variant).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">disabled</td>
                  <td className="p-2 border dark:border-zinc-700">boolean</td>
                  <td className="p-2 border dark:border-zinc-700">false</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Disables the button and shows loading or inactive state.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onClick</td>
                  <td className="p-2 border dark:border-zinc-700">{`() => void`}</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Function to call when the button is clicked.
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

export default ButtonPage;
