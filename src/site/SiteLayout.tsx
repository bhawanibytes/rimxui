import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Search } from "./Search";

/** What every page has: header, search and footer. */
export function SiteLayout() {
  const search = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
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

  return (
    <>
      {/* The site has more than one address, search engines should show this one */}
      <link
        rel="canonical"
        href={`https://rimx.bhawanibytes.space${pathname}`}
      />
      <a
        href="#content"
        className="fixed top-3 left-3 z-30 rounded-lg bg-foreground px-4 py-2 font-medium text-background not-focus:sr-only"
      >
        Skip to content
      </a>
      <Header onSearch={openSearch} />
      <Search ref={search} />
      <Outlet context={search} />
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
