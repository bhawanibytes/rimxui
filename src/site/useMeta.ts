import { useEffect } from "react";

/** Sets the title and the description for search engines while a page is open. */
export function useMeta(title: string, description?: string) {
  useEffect(() => {
    const tag = document.querySelector<HTMLMetaElement>("[name=description]")!;
    const before = { title: document.title, description: tag.content };
    document.title = `${title} | RiMX UI`;
    if (description) tag.content = description;
    return () => {
      document.title = before.title;
      tag.content = before.description;
    };
  }, [title, description]);
}
