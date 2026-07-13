import { useEffect } from "react";

/** Sets the title in the browser tab while a page is open. */
export function useTitle(title = "") {
  useEffect(() => {
    if (!title) return;
    const before = document.title;
    document.title = `${title} | RiMX UI`;
    return () => {
      document.title = before;
    };
  }, [title]);
}
