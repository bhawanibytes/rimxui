import { SkeletonBlock } from "../skeleton/skeleton";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
const SkeletonPage = () => {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-skeleton" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Skeleton Component</h1>
          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            The{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              Skeleton
            </code>{" "}
            component is used to display loading placeholders in your UI. It’s a
            great way to indicate content loading or to improve the perceived
            performance of your website.
          </p>
          <p className="text-base text-gray-700 dark:text-gray-300">
            Skeleton blocks can be customized in terms of width, height, and
            shape (circle or rectangular). The different variants available are
            perfect for various use cases like default blocks, avatars, cards,
            and classic loading structures.
          </p>
        </section>
        <section id="installation" className="mb-12">
          <h1 className="text-h4 mb-6  ">Installation</h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/morphed-button.json",
            }}
          />
        </section>
        {/* Skeleton Block Variants */}
        <PreviewWrapper
          label="Skeleton - Default Variant"
          variant="centered"
          preview={<SkeletonBlock width="100%" height="20px" />}
          code={`
<SkeletonBlock width="100%" height="20px" />
`}
        />
        ;{/* Avatar Variant Preview */}
        <PreviewWrapper
          label="Skeleton - Avatar Variant"
          variant="centered"
          preview={
            <div className="flex items-center space-x-4">
              <SkeletonBlock width="50px" height="50px" circle />
              <div className="flex flex-col space-y-2">
                <SkeletonBlock width="100px" height="16px" />
                <SkeletonBlock width="140px" height="12px" />
              </div>
            </div>
          }
          code={`
<div className="flex items-center space-x-4">
<SkeletonBlock width="50px" height="50px" circle />
<div className="flex flex-col space-y-2">
<SkeletonBlock width="100px" height="16px" />
<SkeletonBlock width="140px" height="12px" />
</div>
</div>
`}
        />
        ;{/* Card Variant Preview */}
        <PreviewWrapper
          label="Skeleton - Card Variant"
          variant="centered"
          preview={
            <div className="w-full p-4 border border-gray-200 rounded-md space-y-3">
              <SkeletonBlock width="100%" height="150px" />
              <SkeletonBlock width="60%" height="20px" />
              <SkeletonBlock width="80%" height="14px" />
            </div>
          }
          code={`
<div className="w-full p-4 border border-gray-200 rounded-md space-y-3">
<SkeletonBlock width="100%" height="150px" />
<SkeletonBlock width="60%" height="20px" />
<SkeletonBlock width="80%" height="14px" />
</div>
`}
        />
        ;{/* Classic Variant Preview */}
        <PreviewWrapper
          label="Skeleton - Classic Variant"
          variant="centered"
          preview={
            <div className="flex space-x-4 p-4 border rounded-md w-full max-w-md">
              <SkeletonBlock width="60px" height="60px" circle />
              <div className="flex flex-col space-y-3 flex-1">
                <SkeletonBlock width="40%" height="18px" />
                <SkeletonBlock width="70%" height="14px" />
                <SkeletonBlock width="100%" height="10px" />
                <SkeletonBlock width="90%" height="10px" />
              </div>
            </div>
          }
          code={`
<div className="flex space-x-4 p-4 border rounded-md w-full max-w-md">
<SkeletonBlock width="60px" height="60px" circle />
<div className="flex flex-col space-y-3 flex-1">
<SkeletonBlock width="40%" height="18px" />
<SkeletonBlock width="70%" height="14px" />
<SkeletonBlock width="100%" height="10px" />
<SkeletonBlock width="90%" height="10px" />
</div>
</div>
`}
        />
        <section id="skeleton-props" className="m-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">
            Skeleton Component Props
          </h2>
          <table className="table-auto w-full border-collapse border border-gray-300 dark:border-zinc-700">
            <thead>
              <tr className="text-left bg-gray-100 dark:bg-zinc-800">
                <th className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  Prop
                </th>
                <th className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  Type
                </th>
                <th className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  width
                </td>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  string
                </td>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  Sets the width of the skeleton block (e.g., "100%", "50px").
                </td>
              </tr>
              <tr>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  height
                </td>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  string
                </td>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  Sets the height of the skeleton block (e.g., "20px", "50px").
                </td>
              </tr>
              <tr>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  circle
                </td>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  boolean
                </td>
                <td className="py-2 px-4 border border-gray-300 dark:border-zinc-700">
                  If true, the skeleton block will be rendered as a circle
                  (useful for avatars).
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default SkeletonPage;

{
  /* Props Section */
}
<div className="space-y-6 p-4">
  <h2 className="text-xl font-semibold">SkeletonBlock Component Props</h2>
  <table className="min-w-full border-collapse table-auto">
    <thead>
      <tr className="border-b">
        <th className="px-4 py-2 text-left">Prop</th>
        <th className="px-4 py-2 text-left">Type</th>
        <th className="px-4 py-2 text-left">Description</th>
        <th className="px-4 py-2 text-left">Default</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="px-4 py-2">width</td>
        <td className="px-4 py-2">string | number</td>
        <td className="px-4 py-2">
          Defines the width of the Skeleton Block. Can be a percentage or a
          fixed value like px, rem, etc.
        </td>
        <td className="px-4 py-2">'100%'</td>
      </tr>
      <tr>
        <td className="px-4 py-2">height</td>
        <td className="px-4 py-2">string | number</td>
        <td className="px-4 py-2">
          Defines the height of the Skeleton Block. Can be a fixed value like px
          or rem.
        </td>
        <td className="px-4 py-2">'20px'</td>
      </tr>
      <tr>
        <td className="px-4 py-2">circle</td>
        <td className="px-4 py-2">boolean</td>
        <td className="px-4 py-2">
          If true, the Skeleton Block will be displayed as a circle (width and
          height will be equal).
        </td>
        <td className="px-4 py-2">false</td>
      </tr>
      <tr>
        <td className="px-4 py-2">className</td>
        <td className="px-4 py-2">string</td>
        <td className="px-4 py-2">
          Allows you to add custom CSS classes to the Skeleton Block for further
          customization.
        </td>
        <td className="px-4 py-2">''</td>
      </tr>
    </tbody>
  </table>
</div>;
