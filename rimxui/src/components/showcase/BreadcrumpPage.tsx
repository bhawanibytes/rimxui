import PreviewWrapper from "../PreviewWrapper";
import { BreadcrumbsBasic } from "../Breadcrump/BreadcrumpsBasic";
import { BreadcrumbsGhost } from "../Breadcrump/BreadcrumpsOutlined";
import { BreadcrumbsOutlined } from "../Breadcrump/BreadcrumpsGhost";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Breadcrumbs" },
];

function BreadcrumbsPage() {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Breadcrumb Component"
        description="The Breadcrumb component helps users navigate through your website by showing their current location in the site hierarchy. It improves user experience by providing clear navigational paths."
      />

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
        label="Basic Usage"
        preview={<BreadcrumbsBasic items={breadcrumbItems} />}
        code={`import { BreadcrumbsBasic } from "@/components/ui/breadcrumbs"

function breadcrumb(){
return(
<BreadcrumbsBasic items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}`}
      />
    </div>
  );

  const renderVariants = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Variants
        </Typography>
        <Typography>
          Breadcrumbs come in three variants: Basic, Outlined, and Ghost. Each
          variant provides a different visual style while maintaining the same
          functionality.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Basic Breadcrumbs"
          preview={<BreadcrumbsBasic items={breadcrumbItems} />}
          code={`import { BreadcrumbsBasic } from "@/components/ui/breadcrumbs"

function breadcrumb(){
return(
<BreadcrumbsBasic items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}`}
        />

        <PreviewWrapper
          label="Outlined Breadcrumbs"
          preview={<BreadcrumbsOutlined items={breadcrumbItems} />}
          code={`import { BreadcrumbsOutlined } from "@/components/ui/breadcrumbs"

function breadcrumb(){
return(
<BreadcrumbsOutlined items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}`}
        />

        <PreviewWrapper
          label="Ghost Breadcrumbs"
          preview={<BreadcrumbsGhost items={breadcrumbItems} />}
          code={`import { BreadcrumbsGhost } from "@/components/ui/breadcrumbs"

function breadcrumb(){
return(
<BreadcrumbsGhost items={${JSON.stringify(breadcrumbItems, null, 2)}} />
)
}`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Hierarchy",
        description:
          "Use breadcrumbs to show a clear path from the homepage to the current page.",
      },
      {
        title: "Consistent Labels",
        description:
          "Use consistent and descriptive labels that match your site's navigation structure.",
      },
      {
        title: "Current Page",
        description:
          "The last item in the breadcrumb should be the current page and should not be a link.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Too Many Levels",
        description:
          "Avoid using breadcrumbs for very deep navigation structures as it can become unwieldy.",
      },
      {
        title: "Inconsistent Paths",
        description:
          "Don't use breadcrumbs that don't match the actual navigation path of your site.",
      },
      {
        title: "Missing Links",
        description:
          "Don't make all items clickable - the current page should not be a link.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Breadcrumb Guidelines"
        description="Following these guidelines will help maintain consistency and improve user experience."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const breadcrumbProps = [
      {
        name: "items",
        type: "Array<{ label: string; href?: string; disabled?: boolean; icon?: ReactNode }>",
        defaultValue: "[]",
        description:
          "An array of breadcrumb objects to define label, link, and optional icon.",
      },
      {
        name: "separator",
        type: "string | ReactNode",
        defaultValue: '"/"',
        description:
          "Custom separator between breadcrumb items (e.g., '>' or an icon).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: '""',
        description:
          "Additional custom CSS classes for the root breadcrumb container.",
      },
      {
        name: "onClick",
        type: "(item: BreadcrumbItem) => void",
        defaultValue: "undefined",
        description: "Optional callback when a breadcrumb item is clicked.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Breadcrumb Props",
            props: breadcrumbProps,
          },
        ]}
      />
    );
  };

  return (
    <div className="min-h-screen px-2 py-4 bg-white text-black dark:bg-neutral-900 dark:text-white">
      <div className="max-w-3xl mx-auto space-y-16">
        {renderIntroduction()}
        {renderVariants()}
        {renderGuidelines()}
        {renderAPIDocs()}
      </div>
    </div>
  );
}

export default BreadcrumbsPage;
