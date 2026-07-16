import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import source from "@/components/ui/card.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Option, Table } from "@/site/Table";
import FormExample from "./form";
import formCode from "./form.tsx?raw";
import LinkExample from "./link";
import linkCode from "./link.tsx?raw";

export default function CardPage() {
  return (
    <DocPage
      title="Card"
      lead="Keeps things together that belong together."
      name="card"
      author={{ name: "Vansh Singh Sura", github: "Vansh-2962" }}
    >
      <Playground
        options={{}}
        render={() => (
          <Card className="w-full max-w-72">
            <CardHeader>
              <CardTitle>Posters</CardTitle>
              <CardDescription>12 files, changed today</CardDescription>
            </CardHeader>
            <CardContent>For the summer festival in Jaipur.</CardContent>
            <CardFooter>
              <Button size="sm">Open</Button>
              <Button size="sm" variant="ghost">
                Share
              </Button>
            </CardFooter>
          </Card>
        )}
        usage={() => `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Posters</CardTitle>
    <CardDescription>12 files, changed today</CardDescription>
  </CardHeader>
  <CardContent>For the summer festival in Jaipur.</CardContent>
  <CardFooter>…</CardFooter>
</Card>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="One card is one thing: one file, one person, one plan."
      >
        <Choice
          good={
            <Card className="w-full max-w-52">
              <CardHeader>
                <CardTitle>Posters</CardTitle>
                <CardDescription>12 files</CardDescription>
              </CardHeader>
            </Card>
          }
          goodText="One border is enough"
          bad={
            <Card className="w-full max-w-52">
              <CardContent>
                <Card>
                  <CardHeader>
                    <CardTitle>Posters</CardTitle>
                    <CardDescription>12 files</CardDescription>
                  </CardHeader>
                </Card>
              </CardContent>
            </Card>
          }
          badText="A card inside a card only adds lines"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="A short form"
          text="Title on top, the action at the bottom."
          code={formCode}
        >
          <FormExample />
        </Example>
        <Example
          title="The whole card is a link"
          text="Only the title is the link, but its area covers the card."
          code={linkCode}
        >
          <LinkExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="All parts take everything a normal element does. Use only the ones you need."
      >
        <Table head={["Name", "What it does"]}>
          <Option name="CardHeader" type="<div>" text="Title and description" />
          <Option name="CardTitle" type="<h3>" text="The heading" />
          <Option
            name="CardDescription"
            type="<p>"
            text="A short line in grey"
          />
          <Option name="CardContent" type="<div>" text="Everything else" />
          <Option
            name="CardFooter"
            type="<div>"
            text="Buttons, next to each other"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="The title is a real heading, so people can jump from card to card."
      >
        <p className="text-muted-foreground">
          CardTitle is an h3. If your page needs another level, write your own
          heading inside CardHeader.
        </p>
      </Section>
    </DocPage>
  );
}
