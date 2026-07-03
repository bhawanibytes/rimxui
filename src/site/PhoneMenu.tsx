import { useEffect, useRef } from "react";
import { ChevronDown, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { PageLinks } from "./PageLinks";
import { pages } from "./pages";

/** The bar under the header on phones. It opens the list of all pages. */
export function PhoneMenu() {
  const { pathname } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = pages.find((page) => page.path === pathname)?.title;

  useEffect(() => dialog.current?.close(), [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="sticky top-[62px] z-10 flex h-11 w-full items-center justify-between border-y border-hair bg-background px-4 text-[15px] font-semibold md:hidden"
      >
        {title ?? "All pages"}
        <ChevronDown className="size-[18px]" />
      </button>
      <dialog
        ref={dialog}
        aria-label="All pages"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background px-4 pb-10 text-foreground"
      >
        <form
          method="dialog"
          className="sticky top-0 -mx-4 flex justify-end bg-background px-4 py-3"
        >
          <button
            aria-label="Close"
            className="grid size-9 place-items-center rounded-lg hover:bg-sunk"
          >
            <X className="size-[18px]" />
          </button>
        </form>
        <nav aria-label="Documentation">
          <PageLinks />
        </nav>
      </dialog>
    </>
  );
}
