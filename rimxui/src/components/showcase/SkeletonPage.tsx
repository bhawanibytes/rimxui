import { SkeletonBlock } from "../skeleton/skeleton";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

const SkeletonPage = () => {
  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Skeleton"
        description="The Skeleton component provides loading placeholders for your UI. It's a great way to indicate content loading or to improve the perceived performance of your website. Skeleton blocks can be customized in terms of width, height, and shape (circle or rectangular)."
      />

      <section id="installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/skeleton.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/skeleton.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/skeleton.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/skeleton.json",
          }}
        />
      </section>
    </div>
  );

  const renderVariants = () => (
    <div className="space-y-8">
      <div>
        <Typography type="heading" level={2}>
          Variants
        </Typography>
        <Typography>
          The Skeleton component comes with several variants to suit different use cases.
        </Typography>
      </div>

      <div className="space-y-6">
        <PreviewWrapper
          label="Default Variant"
          variant="centered"
          preview={<SkeletonBlock width="100%" height="20px" />}
          code={`
<SkeletonBlock width="100%" height="20px" />
`}
        />

        <PreviewWrapper
          label="Avatar Variant"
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

        <PreviewWrapper
          label="Card Variant"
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

        <PreviewWrapper
          label="Classic Variant"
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
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Use Appropriate Sizes",
        description: "Match the skeleton dimensions to the actual content that will be loaded to prevent layout shifts.",
      },
      {
        title: "Group Related Elements",
        description: "Group related skeleton elements together to create a cohesive loading state that matches your content structure.",
      },
      {
        title: "Use Varied Widths",
        description: "Use different widths for text elements to create a more natural and realistic loading state.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Overuse of Skeletons",
        description: "Don't use skeletons for every piece of content. Focus on the main content areas that users are most interested in.",
      },
      {
        title: "Inconsistent Sizing",
        description: "Avoid using inconsistent sizes that don't match the actual content dimensions.",
      },
      {
        title: "Long Loading Times",
        description: "Don't keep skeletons visible for too long. Consider implementing a timeout or error state.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Skeleton Guidelines"
        description="Following these guidelines will help create effective and user-friendly loading states."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const skeletonProps = [
      {
        name: "width",
        type: "string | number",
        defaultValue: "'100%'",
        description: "The width of the skeleton block. Can be a percentage or a fixed value like px, rem, etc.",
      },
      {
        name: "height",
        type: "string | number",
        defaultValue: "'20px'",
        description: "The height of the skeleton block. Can be a fixed value like px or rem.",
      },
      {
        name: "circle",
        type: "boolean",
        defaultValue: "false",
        description: "If true, the skeleton block will be displayed as a circle (width and height will be equal).",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "''",
        description: "Additional CSS classes to apply to the skeleton block.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "SkeletonBlock Props",
            props: skeletonProps,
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
};

export default SkeletonPage;
