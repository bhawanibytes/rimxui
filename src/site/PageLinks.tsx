import { NavLink } from "react-router-dom";
import { ROUTES } from "../routes/routes";
import { pageGroups } from "./pages";

/** The links to all docs pages, for the sidebar and the phone menu. */
export function PageLinks() {
  return pageGroups.map((group) => (
    <div key={group.title} className="not-first:mt-4">
      <p className="pb-1.5 font-semibold">{group.title}</p>
      {group.pages.map((page) => (
        <NavLink
          key={page.path}
          to={page.path}
          end={page.path === ROUTES.docs}
          className="-ml-2.5 block rounded-lg px-2.5 py-[4.5px] text-muted-foreground hover:text-foreground aria-[current=page]:bg-sunk aria-[current=page]:font-semibold aria-[current=page]:text-foreground max-md:py-2"
        >
          {page.title}
        </NavLink>
      ))}
    </div>
  ));
}
