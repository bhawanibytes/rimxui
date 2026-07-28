import { useState, type ReactNode } from "react";
import { Smartphone } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Code } from "./Code";
import { CopyButton } from "./CopyButton";
import { themes, usePreviewTheme } from "./themes";

/** A list is a choice, its first value is the default. `false` is a switch. */
type Options = Record<string, readonly string[] | false>;
type Values<O extends Options> = {
  [K in keyof O]: O[K] extends readonly (infer V)[] ? V : boolean;
};

type PlaygroundProps<O extends Options> = {
  options: O;
  render: (values: Values<O>) => ReactNode;
  /** Gets the chosen options as text, for example ` size="sm" loading`. */
  usage: (props: string) => string;
  /** The file people get when they install the component. */
  source: string;
};

/** The live component with its options, and the code that changes with them. */
export function Playground<const O extends Options>({
  options,
  render,
  usage,
  source,
}: PlaygroundProps<O>) {
  const [values, setValues] = useState<Record<string, string | boolean>>(() =>
    Object.fromEntries(
      Object.entries(options).map(([name, choice]) => [
        name,
        choice ? choice[0] : false,
      ]),
    ),
  );
  const [showSource, setShowSource] = useState(false);
  const [phone, setPhone] = useState(false);

  const props = Object.entries(options)
    .filter(([name, choice]) => values[name] !== (choice && choice[0]))
    .map(([name]) =>
      values[name] === true ? ` ${name}` : ` ${name}="${values[name]}"`,
    )
    .join("");
  const hasOptions = Object.keys(options).length > 0;
  const code = showSource ? source : usage(props);

  function set(name: string, value: string | boolean) {
    setValues({ ...values, [name]: value });
  }

  return (
    <div className="mt-3.5 overflow-hidden rounded-[18px] border border-hair bg-sunk">
      <div
        className={hasOptions ? "grid md:grid-cols-[minmax(0,1fr)_216px]" : ""}
      >
        <div className="flex min-h-[262px] flex-col">
          <div className="flex items-center justify-between p-2.5">
            <ThemePicker />
            <button
              type="button"
              aria-label="Phone width"
              aria-pressed={phone}
              onClick={() => setPhone(!phone)}
              className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground max-md:hidden"
            >
              <Smartphone className="size-4" />
            </button>
          </div>
          <div
            className={`preview mx-auto mb-10 grid w-full flex-1 place-items-center border-x border-dashed px-5 transition-[max-width,border-color] duration-350 ease-out motion-reduce:transition-none ${phone ? "max-w-[375px]" : "max-w-full border-transparent"}`}
          >
            {render(values as Values<O>)}
          </div>
        </div>
        {hasOptions && (
          <div className="grid content-start gap-3.5 border-hair px-4 py-3.5 text-sm max-md:border-t md:border-l">
            {Object.entries(options).map(([name, choice]) =>
              choice ? (
                <fieldset key={name}>
                  <legend className="mb-1.5 text-muted-foreground">
                    {name}
                  </legend>
                  <div className="flex flex-wrap gap-1">
                    {choice.map((value) => (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={values[name] === value}
                        onClick={() => set(name, value)}
                        className="rounded-lg border border-hair px-2.25 py-1 font-medium text-muted-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-background aria-pressed:text-foreground"
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <label
                  key={name}
                  className="flex cursor-pointer items-center justify-between text-muted-foreground"
                >
                  {name}
                  <Switch
                    checked={values[name] === true}
                    onChange={(event) => set(name, event.target.checked)}
                    className="checked:bg-foreground checked:before:bg-background"
                  />
                </label>
              ),
            )}
          </div>
        )}
      </div>
      <div className="flex h-[42px] items-stretch gap-[18px] border-t border-hair pr-2 pl-[18px] text-sm font-medium">
        {["Usage", "The file you get"].map((title, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={showSource === (index === 1)}
            onClick={() => setShowSource(index === 1)}
            className="border-b-2 border-transparent text-muted-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground"
          >
            {title}
          </button>
        ))}
        <CopyButton
          text={code}
          label="Copy code"
          className="ml-auto self-center"
        />
      </div>
      <div className="max-h-[420px] overflow-auto px-[18px] pt-1 pb-[18px]">
        <div hidden={showSource}>
          <h3 className="sr-only">Usage</h3>
          <Code>{usage(props)}</Code>
        </div>
        <div hidden={!showSource}>
          <h3 className="sr-only">The file you get</h3>
          <Code>{source}</Code>
        </div>
      </div>
    </div>
  );
}

/** Changes the theme of all previews. The themes are in themes.css. */
function ThemePicker() {
  const { theme, choose } = usePreviewTheme();

  return (
    <div role="group" aria-label="Theme" className="flex">
      {themes.map(({ id, name, look }) => (
        <button
          key={id}
          type="button"
          aria-label={name}
          title={name}
          aria-pressed={theme === id}
          onClick={(event) => choose(id, event.currentTarget)}
          className="group grid size-8 place-items-center rounded-lg hover:bg-muted"
        >
          <span
            className={`size-[15px] outline-2 outline-offset-2 outline-transparent group-aria-pressed:outline-foreground ${look}`}
          />
        </button>
      ))}
    </div>
  );
}
