import PreviewWrapper from "../PreviewWrapper";
import { BreadcrumbsBasic } from "../Breadcrump/BreadcrumpsBasic";
import { BreadcrumbsGhost } from "../Breadcrump/BreadcrumpsOutlined";
import { BreadcrumbsOutlined } from "../Breadcrump/BreadcrumpsGhost";
import { CliTabs } from "../CliTabs/CliTab";

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Breadcrumbs" },
];

function BreadcrumbsPage() {
  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <section id="about-breadcrumb" className="mb-12">
          <h1 className="text-4xl font-semibold mb-4">Breadcrumb Component</h1>
          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            The{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              Breadcrumb
            </code>{" "}
            component helps users navigate through your website by showing their
            current location in the site hierarchy. It improves user experience
            by providing clear navigational paths.
          </p>
          <p className="text-base text-gray-700 dark:text-gray-300 mb-4">
            It is especially useful in multi-level websites, such as dashboards,
            e-commerce categories, or documentation pages, where the user might
            want to go back to a previous level quickly.
          </p>
          <p className="text-base text-gray-700 dark:text-gray-300">
            The component takes an array of{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              items
            </code>{" "}
            that define the label and path for each breadcrumb step. You can
            also customize the styles with props like{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              separator
            </code>
            ,{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              containerClass
            </code>
            , and{" "}
            <code className="bg-gray-100 dark:bg-zinc-800 px-1 py-0.5 rounded">
              itemClass
            </code>{" "}
            for full visual control.
          </p>
        </section>

        <section id="#installation">
          <h1 className="text-h4 mb-6">Installation</h1>
          <CliTabs
            commands={{
              pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/breadcrumps.json",
              npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/breadcrumps.json",
              bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/breadcrumps.json",
              yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/breadcrumps.json",
            }}
          />
        </section>
        <PreviewWrapper
          label="Basic Breadcrumbs"
          preview={<BreadcrumbsBasic items={breadcrumbItems} />}
          code={`import { BreadcrumbsBasic } from "@/components/ui/breadcrumbs"

function breadcrumb(){
return(
<BreadcrumbsBasic items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}
          `}
        />

        <PreviewWrapper
          label="Outlined Breadcrumbs"
          preview={<BreadcrumbsOutlined items={breadcrumbItems} />}
          code={`
      import { BreadcrumbsOutlined } from "@/components/ui/breadcrumbs"
function breadcrumb(){
return(
<BreadcrumbsOutlined items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}`}
        />

        <PreviewWrapper
          label="Ghost Breadcrumbs"
          preview={<BreadcrumbsGhost items={breadcrumbItems} />}
          code={`
      import { BreadcrumbsGhost } from "@/components/ui/breadcrumbs"
function breadcrumb(){
return(
<BreadcrumbsGhost items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}`}
        />
        <div className="mt-12 text-sm">
          <h2 className="text-xl font-semibold mb-4">Breadcrumb Props</h2>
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
                  <td className="p-2 border dark:border-zinc-700">items</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Array&lt;
                    {`{ label: string; href?: string; disabled?: boolean; icon?: ReactNode }`}
                    &gt;
                  </td>
                  <td className="p-2 border dark:border-zinc-700">[]</td>
                  <td className="p-2 border dark:border-zinc-700">✅</td>
                  <td className="p-2 border dark:border-zinc-700">
                    An array of breadcrumb objects to define label, link, and
                    optional icon.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">separator</td>
                  <td className="p-2 border dark:border-zinc-700">
                    string | ReactNode
                  </td>
                  <td className="p-2 border dark:border-zinc-700">"/"</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Custom separator between breadcrumb items (e.g.,{" "}
                    <code>&gt;</code> or an icon).
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">className</td>
                  <td className="p-2 border dark:border-zinc-700">string</td>
                  <td className="p-2 border dark:border-zinc-700">""</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Additional custom CSS classes for the root breadcrumb
                    container.
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border dark:border-zinc-700">onClick</td>
                  <td className="p-2 border dark:border-zinc-700">
                    (item: BreadcrumbItem) =&gt; void
                  </td>
                  <td className="p-2 border dark:border-zinc-700">—</td>
                  <td className="p-2 border dark:border-zinc-700">❌</td>
                  <td className="p-2 border dark:border-zinc-700">
                    Optional callback when a breadcrumb item is clicked.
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

export default BreadcrumbsPage;
