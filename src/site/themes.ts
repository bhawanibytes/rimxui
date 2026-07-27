import { useState } from "react";

/** The themes of themes.css. `look` draws their colour and corner. */
export const themes = [
  { id: "iris", name: "Iris", look: "rounded-[30%] bg-[#8475ff]" },
  {
    id: "mono",
    name: "Mono",
    look: "rounded-[20%] bg-[#141416] dark:bg-[#f2f2f4]",
  },
  { id: "coral", name: "Coral", look: "rounded-full bg-[#ff6f59]" },
  { id: "moss", name: "Moss", look: "rounded-[1px] bg-[#3fc581]" },
];

/** The theme of all previews. */
export function usePreviewTheme() {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme ?? "iris",
  );

  return {
    theme,
    choose(id: string) {
      document.documentElement.dataset.theme = id;
      setTheme(id);
    },
  };
}
