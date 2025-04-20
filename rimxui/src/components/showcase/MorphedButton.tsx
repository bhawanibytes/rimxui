import {
  Heart,
  HeartOff,
  Bell,
  BellOff,
  UserPlus,
  UserCheck,
} from "lucide-react";
import MorphingButton from "../MorphedButton/Morphed";
import { CliTabs } from "../CliTabs/CliTab";
import PreviewWrapper from "../PreviewWrapper";

export default function ExampleButtons() {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-morphedButton" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">
            Morphing Button
          </h1>

          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            A Morphing Button dynamically changes its appearance, text, and
            icons when clicked. It offers various customizable properties like
            background colors, icons, and durations, providing interactive and
            engaging user interfaces.
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            To implement the Morphing Button in your project, you need to
            install the required package first.
          </p>
        </section>
        {/* Installation Section */}
        <section id="installation" className="mb-12">
          <h1 className="text-h4 mb-6  ">
            Installation
          </h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
            }}
          />
        </section>

        {/* 1. Follow / Following Button */}
        <PreviewWrapper
          label="Lucide Icon Button"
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

        {/* 2. Subscribe / Unsubscribe (Auto-Revert) */}
        <PreviewWrapper
          label="Auto-Revert Button"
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

        {/* 3. Like / Liked - No Tap Effect */}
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

        {/* 4. Emoji Style Button */}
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

        {/* 5. Custom JSX Icons */}
        <PreviewWrapper
          label="Custom JSX Button"
          variant="centered"
          preview={
            <div className="flex justify-center items-center p-4 gap-4 dark:bg-neutral-90">
              <MorphingButton
                initialLabel="Thumbs Up"
                morphedLabel="Thumbs Down"
                initialContent={
                  <img src="" alt="thumbs-up" className="w-5 h-5" />
                }
                morphedContent={
                  <img
                    src="https://media.istockphoto.com/id/1456527662/vector/thumbs-down-icon-with-reflection-on-white-background.jpg?s=612x612&w=0&k=20&c=Vg4OYR3zV5xkTG0fnPCt0H7smGKzBIq8fdgh4yLWI4Y="
                    alt="thumbs-down"
                    className="w-5 h-5"
                  />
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
  initialContent={<img src="thumbs-up-image-url" alt="thumbs-up" />}
  morphedContent={<img src="thumbs-down-image-url" alt="thumbs-down" />}
  initialBgColor="bg-yellow-400 hover:bg-yellow-500"
  morphedBgColor="bg-blue-500 hover:bg-blue-600"
  width="w-40"
  height="h-12"
/>`}
        />

        {/* 6. Always Morphed Button */}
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
        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">MorphingButton Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">
                    initialLabel
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Initial button label (e.g., "Follow")
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    morphedLabel
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Label after morph (e.g., "Following")
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    initialIcon
                  </td>
                  <td className="p-2 border dark:border-zinc-700">
                    LucideIcon
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Icon for initial state
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    morphedIcon
                  </td>
                  <td className="p-2 border dark:border-zinc-700">
                    LucideIcon
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Icon for morphed state
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    initialContent
                  </td>
                  <td className="p-2 border dark:border-zinc-700">
                    React.ReactNode
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom JSX for initial state
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    morphedContent
                  </td>
                  <td className="p-2 border dark:border-zinc-700">
                    React.ReactNode
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom JSX for morphed state
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    initialBgColor
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">
                    bg-blue-500
                  </td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Tailwind class for initial background
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    morphedBgColor
                  </td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">
                    bg-green-500
                  </td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Tailwind class for morphed background
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">width</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">w-32</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Tailwind class for width
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">height</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">h-10</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Tailwind class for height
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">iconSize</td>
                  <td className="p-2 border dark:border-zinc-700">number</td>
                  <td className="p-2 border dark:border-zinc-700">20</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Icon size in px
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">
                    disableTapEffect
                  </td>
                  <td className="p-2 border dark:border-zinc-700">boolean</td>
                  <td className="p-2 border dark:border-zinc-700">false</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Disable tap animation
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">duration</td>
                  <td className="p-2 border dark:border-zinc-700">number</td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Morph delay in milliseconds
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">className</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Additional Tailwind classes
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
