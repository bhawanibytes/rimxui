import { useState } from "react";
import {
  PaginationBasic,
  PaginationOutlined,
  PaginationGhost,
} from "../Pagination/Pagination";
import PreviewWrapper from "../PreviewWrapper";
import { CliTabs } from "../CliTabs/CliTab";
import { Typography } from "../Typography/Typography";
import {
  PreviewPageContainer,
  ShowcaseAPIReference,
  ShowcaseGuidelines,
  ShowcaseHeader,
} from "./common";

function PaginationPage() {
  const [page1, setPage1] = useState(1);
  const [page2, setPage2] = useState(1);
  const [page3, setPage3] = useState(1);

  const renderIntroduction = () => (
    <div className="space-y-6">
      <ShowcaseHeader
        title="Pagination"
        description="Our Pagination components provide a flexible and intuitive way to navigate through content divided into multiple pages. With three distinct variants - Basic, Outlined, and Ghost - you can choose the style that best fits your application's design language."
      />

      <section id="#installation">
        <h1 className="text-h4 mb-6">Installation</h1>
        <CliTabs
          commands={{
            pnpm: "pnpm dlx shadcn@latest add http://rimxui.vercel.app/registry/pagination.json",
            npm: "npx shadcn@latest add http://rimxui.vercel.app/registry/pagination.json",
            bun: "bunx shadcn@latest add http://rimxui.vercel.app/registry/pagination.json",
            yarn: "yarn dlx shadcn@latest add http://rimxui.vercel.app/registry/pagination.json",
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
          Choose from three distinct pagination styles to match your
          application's design language.
        </Typography>
      </div>

      <div className="space-y-10">
        <PreviewWrapper
          label="Basic Pagination"
          preview={
            <PaginationBasic
              currentPage={page1}
              totalPages={5}
              onPageChange={setPage1}
            />
          }
          code={`<PaginationBasic currentPage={1} totalPages={5} onPageChange={setPage1} />`}
        />

        <PreviewWrapper
          label="Outlined Pagination"
          preview={
            <PaginationOutlined
              currentPage={page2}
              totalPages={5}
              onPageChange={setPage2}
            />
          }
          code={`<PaginationOutlined currentPage={1} totalPages={5} onPageChange={setPage2} />`}
        />

        <PreviewWrapper
          label="Ghost Pagination"
          preview={
            <PaginationGhost
              currentPage={page3}
              totalPages={5}
              onPageChange={setPage3}
            />
          }
          code={`<PaginationGhost currentPage={1} totalPages={5} onPageChange={setPage3} />`}
        />
      </div>
    </div>
  );

  const renderGuidelines = () => {
    const bestPractices = [
      {
        title: "Clear Navigation",
        description:
          "Always include Previous and Next buttons to provide clear navigation between pages.",
      },
      {
        title: "Current Page Indication",
        description:
          "Clearly indicate the current page to help users understand their position in the sequence.",
      },
      {
        title: "Responsive Design",
        description:
          "Ensure pagination controls remain usable and accessible on all screen sizes.",
      },
    ];

    const thingsToAvoid = [
      {
        title: "Too Many Pages",
        description:
          "Avoid showing too many page numbers at once. Consider using ellipsis (...) for long sequences.",
      },
      {
        title: "Hidden Navigation",
        description:
          "Don't hide navigation controls or make them difficult to find.",
      },
      {
        title: "Inconsistent Styling",
        description:
          "Maintain consistent styling across all pagination instances in your application.",
      },
    ];

    return (
      <ShowcaseGuidelines
        title="Pagination Guidelines"
        description="Following these guidelines will help create a consistent and user-friendly pagination experience."
        bestPractices={bestPractices}
        thingsToAvoid={thingsToAvoid}
      />
    );
  };

  const renderAPIDocs = () => {
    const paginationProps = [
      {
        name: "currentPage",
        type: "number",
        defaultValue: "required",
        description: "The currently active page number.",
      },
      {
        name: "totalPages",
        type: "number",
        defaultValue: "required",
        description: "The total number of pages available.",
      },
      {
        name: "onPageChange",
        type: "(page: number) => void",
        defaultValue: "required",
        description: "Callback function called when the page changes.",
      },
    ];

    return (
      <ShowcaseAPIReference
        title="API Documentation"
        propTables={[
          {
            title: "Pagination Props",
            props: paginationProps,
          },
        ]}
      />
    );
  };

  return (
    <PreviewPageContainer>
      {renderIntroduction()}
      {renderVariants()}
      {renderGuidelines()}
      {renderAPIDocs()}
    </PreviewPageContainer>
  );
}

export default PaginationPage;
