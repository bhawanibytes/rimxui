import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { scrollSmoothly } from "./scrollSmoothly";

/** Lists the sections of the page and marks the one you are reading. */
export function OnThisPage() {
  const [sections, setSections] = useState<{ id: string; title: string }[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const headings = [
      ...document.querySelectorAll("#content h2[id]:not(dialog *)"),
    ];
    setSections(
      headings.map((heading) => ({
        id: heading.id,
        title: heading.textContent ?? "",
      })),
    );

    function update() {
      const atEnd =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = headings.filter(
        (heading) => heading.getBoundingClientRect().top < 160,
      ).length;
      setCurrent(atEnd ? headings.length - 1 : Math.max(passed - 1, 0));
    }
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[92px] self-start text-[14.5px] max-lg:hidden"
    >
      <p className="pb-2.5 font-semibold">On this page</p>
      {sections.map((section, index) => (
        <Link
          key={section.id}
          to={`#${section.id}`}
          onClick={scrollSmoothly}
          aria-current={index === current ? "true" : undefined}
          className="block border-l-2 border-hair py-1 pl-3 text-muted-foreground hover:text-foreground aria-[current=true]:border-foreground aria-[current=true]:text-foreground"
        >
          {section.title}
        </Link>
      ))}
    </nav>
  );
}
