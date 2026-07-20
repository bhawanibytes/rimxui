import { Link } from "react-router-dom";
import { pageGroups } from "@/site/pages";
import { PreviewPageContainer, ShowcaseHeader } from "./common";

const components = pageGroups.slice(1).flatMap((group) => group.pages);

const ComponentsPage = () => {
  return (
    <PreviewPageContainer>
      <ShowcaseHeader
        title="Components"
        description={`${components.length} components. Pick one to see it, try it and copy it.`}
      />
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {components.map((component) => (
          <Link
            key={component.path}
            to={component.path}
            className="rounded-lg border p-4 font-medium hover:border-primary"
          >
            {component.title}
          </Link>
        ))}
      </div>
    </PreviewPageContainer>
  );
};

export default ComponentsPage;
