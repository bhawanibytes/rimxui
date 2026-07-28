import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ROUTES } from "@/routes/routes";
import { CodeBlock } from "@/site/CodeBlock";
import { DocPage, Section } from "@/site/DocPage";
import { Table } from "@/site/Table";

const fonts = ["Instrument Sans", "Geist", "Figtree", "JetBrains Mono"];

/** The colours of a theme. The same lightness for every hue keeps text readable. */
function colours(hue: number) {
  return {
    light: {
      primary: `oklch(0.5 0.17 ${hue})`,
      "primary-foreground": "oklch(1 0 0)",
      accent: `oklch(0.95 0.03 ${hue})`,
      "accent-foreground": `oklch(0.4 0.13 ${hue})`,
      ring: `oklch(0.5 0.17 ${hue})`,
    },
    dark: {
      primary: `oklch(0.76 0.14 ${hue})`,
      "primary-foreground": `oklch(0.2 0.05 ${hue})`,
      accent: `oklch(0.3 0.06 ${hue})`,
      "accent-foreground": `oklch(0.85 0.09 ${hue})`,
      ring: `oklch(0.76 0.14 ${hue})`,
    },
  };
}

export default function ThemingPage() {
  const [hue, setHue] = useState(285);
  const [corners, setCorners] = useState(10);
  const [font, setFont] = useState(fonts[0]);
  const { light, dark } = colours(hue);

  const preview: Record<string, string> = {
    "--radius": `${corners}px`,
    "--preview-font": `"${font}", sans-serif`,
  };
  for (const [name, value] of Object.entries(light))
    preview[`--${name}`] =
      `light-dark(${value}, ${dark[name as keyof typeof dark]})`;

  const css = `:root {
${lines(light)}
  --radius: ${corners / 16}rem;
}

.dark {
${lines(dark)}
}

@theme inline {
  --font-sans: "${font}", sans-serif;
}`;

  return (
    <DocPage
      title="Theming"
      lead="Pick a colour, corners and a font. Copy the result into your CSS file, and every component follows."
    >
      <div className="mt-6 grid overflow-hidden rounded-[18px] border border-hair bg-sunk md:grid-cols-[230px_minmax(0,1fr)]">
        <div className="grid content-start gap-5 border-hair p-5 text-[14.5px] font-medium max-md:border-b md:border-r">
          <label className="grid gap-2">
            <span className="flex justify-between">
              Colour <output className="text-muted-foreground">{hue}°</output>
            </span>
            <input
              type="range"
              min={0}
              max={359}
              value={hue}
              onChange={(event) => setHue(Number(event.target.value))}
              className="slider w-full bg-[linear-gradient(90deg_in_oklch_longer_hue,oklch(0.7_0.16_0),oklch(0.7_0.16_360))] bg-size-[100%_8px]"
            />
          </label>
          <label className="grid gap-2">
            <span className="flex justify-between">
              Corners{" "}
              <output className="text-muted-foreground">{corners} px</output>
            </span>
            <input
              type="range"
              min={0}
              max={20}
              value={corners}
              onChange={(event) => setCorners(Number(event.target.value))}
              className="slider w-full bg-linear-to-r from-border to-border bg-size-[100%_4px]"
            />
          </label>
          <label className="grid gap-2">
            Font
            <Select
              value={font}
              onChange={(event) => setFont(event.target.value)}
            >
              {fonts.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </Select>
          </label>
        </div>
        <div
          className="preview grid place-items-center px-5 py-7"
          style={preview as CSSProperties}
        >
          <InvitePeople />
        </div>
      </div>
      <Section
        title="Your CSS"
        intro="Paste it at the end of index.css or globals.css. The font itself has to be loaded in your project too."
      >
        <CodeBlock>{css}</CodeBlock>
      </Section>
      <Section
        title="Colour names"
        intro="Components only use these names, never a fixed colour. They are the ones of shadcn, so themes made for shadcn work too."
      >
        <Table head={["Name", "Used for"]}>
          {names.map(([name, use]) => (
            <tr key={name}>
              <td>
                <span
                  className="mr-2.5 inline-block size-4.5 rounded-[5px] border align-[-4px]"
                  style={{ background: `var(--${name})` }}
                />
                <code className="text-[13px]">--{name}</code>
              </td>
              <td className="text-muted-foreground">{use}</td>
            </tr>
          ))}
        </Table>
        <p className="mt-4 text-muted-foreground">
          Most of them have a partner for the text on top, for example
          --primary-foreground.
        </p>
      </Section>
      <Section
        title="Dark mode"
        intro="Components switch when the page has the class dark."
      >
        <CodeBlock>{'<html class="dark">'}</CodeBlock>
        <p className="mt-3 text-muted-foreground">
          The{" "}
          <Link
            to={ROUTES.darkModeDocs}
            className="text-foreground underline decoration-foreground/40 underline-offset-3 hover:decoration-foreground"
          >
            Theme toggle
          </Link>{" "}
          sets it for you.
        </p>
      </Section>
    </DocPage>
  );
}

function lines(names: Record<string, string>) {
  return Object.entries(names)
    .map(([name, value]) => `  --${name}: ${value};`)
    .join("\n");
}

function InvitePeople() {
  return (
    <Card className="w-full max-w-[330px]">
      <CardHeader>
        <CardTitle>Invite people</CardTitle>
        <CardDescription>
          3 of 5 places taken <Chip variant="primary">Team</Chip>
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Label>
          Email
          <Input type="email" placeholder="name@example.com" />
        </Label>
        <Label className="flex items-center justify-between">
          Send a welcome note
          <Switch defaultChecked />
        </Label>
        <Button>Send invite</Button>
      </CardContent>
    </Card>
  );
}

const names = [
  ["primary", "Main button, switches, chosen options"],
  ["background", "The page and inputs"],
  ["foreground", "Text"],
  ["card", "Cards"],
  ["popover", "Modal and Toast"],
  ["secondary", "Buttons that matter less"],
  ["muted", "Quiet surfaces. Its partner is the grey text"],
  ["accent", "Questions in a chat"],
  ["destructive", "Deleting things, errors"],
  ["border", "Lines"],
  ["input", "The outline of inputs"],
  ["ring", "The outline of the element with the focus"],
];
