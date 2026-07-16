import { CliTabs } from "@/components/ui/cli-tabs";
import PreviewWrapper from "../PreviewWrapper";
import {
  SidebarBasic,
  SidebarCompact,
  SidebarPro,
  SidebarWithSections,
} from "../Sidebar/Sidebar.tsx";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

export const SidebarPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Sidebar"
        description="The Sidebar component provides a flexible and customizable navigation interface for your application. It supports various layouts, icons, and interactive elements to create a professional and user-friendly navigation experience."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/sidebar.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/sidebar.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/sidebar.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/sidebar.json",
          }}
        />
      </section>

      <PreviewWrapper
        variant="centered"
        label="Basic Sidebar"
        preview={<SidebarBasic />}
        code={`<SidebarBasic />`}
      />
    </div>
  );

  const renderVariants = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Variants</h2>
        <p className="text-muted-foreground">
          The Sidebar component comes in several variants to suit different use
          cases and design requirements.
        </p>
      </div>

      <PreviewWrapper
        variant="centered"
        label="Professional Sidebar (with Icons, Profile, Search)"
        preview={<SidebarPro />}
        code={`<SidebarPro />`}
      />

      <PreviewWrapper
        variant="centered"
        label="Compact Sidebar"
        preview={<SidebarCompact />}
        code={`<SidebarCompact />`}
      />

      <PreviewWrapper
        variant="centered"
        label="Sidebar With Sections"
        preview={<SidebarWithSections />}
        code={`<SidebarWithSections />`}
      />
    </div>
  );

  const renderGuidelines = () => (
    <ShowcaseGuidelines
      title="Usage Guidelines"
      bestPractices={[
        {
          title: "Navigation Structure",
          description:
            "Use the Sidebar for primary navigation in your application. Group related items together and use sections to organize content hierarchically.",
        },
        {
          title: "Responsive Design",
          description:
            "The Sidebar can be collapsed on smaller screens. Consider using a hamburger menu or similar pattern for mobile views.",
        },
        {
          title: "Accessibility",
          description:
            "Ensure all interactive elements have proper ARIA labels and keyboard navigation support. Use semantic HTML elements for better screen reader support.",
        },
        {
          title: "Visual Hierarchy",
          description:
            "Use icons, colors, and spacing to create a clear visual hierarchy. Active states should be clearly distinguishable from inactive ones.",
        },
      ]}
      thingsToAvoid={[
        {
          title: "Overcrowding",
          description:
            "Avoid adding too many items to the sidebar. Keep the navigation focused and organized.",
        },
        {
          title: "Inconsistent Styling",
          description:
            "Don't mix different styles or themes within the same sidebar. Maintain visual consistency.",
        },
        {
          title: "Poor Mobile Experience",
          description:
            "Don't neglect mobile users. Ensure the sidebar is usable on all screen sizes.",
        },
      ]}
    />
  );

  const renderAPIDocs = () => (
    <ShowcaseAPIReference
      title="API Reference"
      propTables={[
        {
          title: "Sidebar Props",
          props: [
            {
              name: "variant",
              type: "'basic' | 'pro' | 'compact' | 'withSections'",
              defaultValue: "'basic'",
              description: "The variant of the sidebar to display",
            },
            {
              name: "collapsed",
              type: "boolean",
              defaultValue: "false",
              description: "Whether the sidebar is collapsed",
            },
            {
              name: "onCollapse",
              type: "(collapsed: boolean) => void",
              defaultValue: "undefined",
              description:
                "Callback function when sidebar collapse state changes",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "undefined",
              description: "Additional CSS classes to apply to the sidebar",
            },
          ],
        },
      ]}
    />
  );

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderVariants()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
};

export default SidebarPage;
