import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../routes/routes";
import { scrollSmoothly } from "./scrollSmoothly";

export function Footer() {
  const atHome = useLocation().pathname === ROUTES.home;

  return (
    <footer className="mx-auto mt-[110px] flex max-w-[1240px] flex-wrap justify-between gap-x-6 gap-y-2 border-t border-hair px-4 pt-6 pb-11 text-[14.5px] text-muted-foreground md:px-6">
      <span>RiMX UI is open source, under the MIT license.</span>
      <span className="flex gap-5.5">
        <Link
          to={`${ROUTES.home}#team`}
          onClick={atHome ? scrollSmoothly : undefined}
          className="hover:text-foreground"
        >
          The team
        </Link>
        <a
          href="https://github.com/bhawanibytes/rimxui"
          className="hover:text-foreground"
        >
          Source on GitHub
        </a>
      </span>
    </footer>
  );
}
