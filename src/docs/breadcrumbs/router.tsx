import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export default function DocsPath() {
  return (
    <Breadcrumbs>
      <Link to="/docs">Docs</Link>
      <Link to="/docs/components">Components</Link>
      <span aria-current="page">Breadcrumbs</span>
    </Breadcrumbs>
  );
}
