import { useEffect, useRef, type RefObject } from "react";
import { ChevronDown } from "lucide-react";
import {
  Link,
  Outlet,
  useLocation,
  useNavigation,
  useOutletContext,
} from "react-router-dom";
import { PageLinks } from "./PageLinks";
import { pages } from "./pages";
import { useTitle } from "./useTitle";

export function DocsLayout() {
  const { pathname } = useLocation();
  const index = pages.findIndex((page) => page.path === pathname);
  const loading = useNavigation().state === "loading";
  useTitle(pages[index]?.title);
  const search = useOutletContext<RefObject<HTMLDialogElement>>();

  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    // The menu is longer than most screens, so show the part with the open page
    const link = menu.current?.querySelector<HTMLElement>("[aria-current]");
    if (!menu.current || !link) return;
    const { top, bottom } = menu.current.getBoundingClientRect();
    const place = link.getBoundingClientRect();
    if (place.top < top || place.bottom > bottom)
      menu.current.scrollTop += place.top - (top + bottom) / 2;
  }, [pathname]);

  const previous = pages[index - 1];
  const next = index >= 0 ? pages[index + 1] : undefined;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          search.current.showModal();
          // Not the text field, so the keyboard doesn't cover the list
          search.current.focus();
        }}
        className="sticky top-[62px] z-10 flex h-11 w-full items-center justify-between border-y border-hair bg-background px-4 text-[15px] font-semibold md:hidden"
      >
        {pages[index]?.title ?? "All pages"}
        <ChevronDown className="size-[18px]" />
      </button>
      <div className="mx-auto grid max-w-[1240px] gap-9 px-4 pt-5 md:grid-cols-[184px_minmax(0,1fr)] md:px-6 md:pt-[30px] lg:gap-14">
        <nav
          ref={menu}
          aria-label="Documentation"
          className="hide-scrollbar sticky top-[92px] max-h-[calc(100vh-110px)] self-start overflow-y-auto pl-2.5 text-[14.5px] max-md:hidden"
        >
          <PageLinks />
        </nav>
        <main
          id="content"
          tabIndex={-1}
          className={`min-w-0 transition-opacity motion-reduce:transition-none ${loading ? "opacity-50 delay-150" : ""}`}
        >
          <Outlet />
          <nav
            aria-label="Previous and next page"
            className="mt-15 grid grid-cols-2 gap-3.5 lg:mr-[204px]"
          >
            {previous && <PageLink label="Previous" page={previous} />}
            {next && <PageLink label="Next" page={next} />}
          </nav>
        </main>
      </div>
    </>
  );
}

function PageLink({
  label,
  page,
}: {
  label: "Previous" | "Next";
  page: (typeof pages)[number];
}) {
  return (
    <Link
      to={page.path}
      className={`rounded-xl border px-[18px] py-[15px] font-semibold hover:bg-sunk ${label === "Next" ? "col-start-2 text-right" : ""}`}
    >
      <small className="block text-sm font-normal text-muted-foreground">
        {label}
      </small>
      {page.title}
    </Link>
  );
}
