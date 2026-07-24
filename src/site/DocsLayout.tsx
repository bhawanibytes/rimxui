import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import {
  Link,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigation,
} from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageLinks } from "./PageLinks";
import { Search } from "./Search";
import { pages } from "./pages";
import { useTitle } from "./useTitle";

export function DocsLayout() {
  const { pathname } = useLocation();
  const index = pages.findIndex((page) => page.path === pathname);
  const loading = useNavigation().state === "loading";
  useTitle(pages[index]?.title);
  const search = useRef<HTMLDialogElement>(null);
  const openSearch = () => search.current?.showModal();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        search.current?.showModal();
      }
    }
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, []);

  const previous = pages[index - 1];
  const next = index >= 0 ? pages[index + 1] : undefined;

  return (
    <>
      <a
        href="#content"
        className="fixed top-3 left-3 z-30 rounded-lg bg-foreground px-4 py-2 font-medium text-background not-focus:sr-only"
      >
        Skip to content
      </a>
      <Header onSearch={openSearch} />
      <button
        type="button"
        onClick={() => {
          openSearch();
          // Not the text field, so the keyboard doesn't cover the list
          search.current?.focus();
        }}
        className="sticky top-[62px] z-10 flex h-11 w-full items-center justify-between border-y border-hair bg-background px-4 text-[15px] font-semibold md:hidden"
      >
        {pages[index]?.title ?? "All pages"}
        <ChevronDown className="size-[18px]" />
      </button>
      <Search ref={search} />
      <div className="mx-auto grid max-w-[1240px] gap-9 px-4 pt-5 md:grid-cols-[184px_minmax(0,1fr)] md:px-6 md:pt-[30px] lg:gap-14">
        <nav
          aria-label="Documentation"
          className="hide-scrollbar sticky top-[92px] max-h-[calc(100vh-110px)] self-start overflow-y-auto pl-2.5 text-[14.5px] max-md:hidden"
        >
          <PageLinks />
        </nav>
        <main
          id="content"
          tabIndex={-1}
          className={`min-w-0 transition-opacity ${loading ? "opacity-50 delay-150" : ""}`}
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
      <Footer />
      <ScrollRestoration
        // Every page opened by its address has the key "default". Without this,
        // it would get the scroll position of the page before
        getKey={({ key, pathname, hash }) =>
          key === "default" ? pathname + hash : key
        }
      />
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
