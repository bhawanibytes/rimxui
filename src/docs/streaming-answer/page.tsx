import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { StreamingAnswer } from "@/components/ui/streaming-answer";
import source from "@/components/ui/streaming-answer.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Option, Table } from "@/site/Table";
import FetchExample from "./fetch";
import fetchCode from "./fetch.tsx?raw";
import ScrollExample from "./scroll";
import scrollCode from "./scroll.tsx?raw";

export default function StreamingAnswerPage() {
  return (
    <DocPage
      title="Streaming answer"
      lead="Text that appears while the AI is still writing, evenly and without jumping."
      name="streaming-answer"
    >
      <Playground
        options={{}}
        render={() => <StreamDemo />}
        usage={() => `import { StreamingAnswer } from "@/components/ui/streaming-answer";

<StreamingAnswer text={text} busy={busy} />

// With Markdown
<StreamingAnswer text={text} busy={busy}>
  {(text) => <Markdown>{text}</Markdown>}
</StreamingAnswer>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="It is for text that takes a few seconds to arrive."
      >
        <Choice
          good={
            <StreamingAnswer
              busy
              text="They print 500 posters and deliver "
              className="w-full"
            />
          }
          goodText="An answer that is still being written"
          bad={<StreamingAnswer busy text="Saved " />}
          badText="Text you already have. Show it at once"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="From your server"
          text="The server sends uneven pieces. You see an even flow."
          code={fetchCode}
        >
          <FetchExample />
        </Example>
        <Example
          title="Stay at the end"
          text="One line of CSS, no code for scrolling."
          code={scrollCode}
        >
          <ScrollExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <div> does, except children."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="text"
            type="string"
            text="Everything that has arrived so far, not only the new piece"
          />
          <Option
            name="busy"
            type="boolean"
            text="More text is coming. Shows the cursor"
            initial="false"
          />
          <Option
            name="children"
            type="(text: string) => ReactNode"
            text="Draws the text yourself, for example as Markdown"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Screen readers wait until the answer is complete, and then read it once."
      >
        <p className="text-muted-foreground">
          For people who turned off motion, the text appears as soon as it
          arrives.
        </p>
      </Section>
    </DocPage>
  );
}

const pieces = [
  "They print 500 posters ",
  "and deliver on 12 March. Changes after 4 March ",
  "cost extra, so check the colours ",
  "this week.",
];

/** Adds one uneven piece after the other, like a real AI. */
function StreamDemo() {
  const [count, setCount] = useState(0);
  const [round, setRound] = useState(0);
  const busy = count < pieces.length;

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setCount(count + 1), 600);
    return () => clearTimeout(timer);
  }, [busy, count]);

  return (
    <div className="grid w-full max-w-sm justify-items-start gap-4">
      <StreamingAnswer
        key={round}
        text={pieces.slice(0, count).join("")}
        busy={busy}
        className="min-h-17"
      />
      <Button
        size="sm"
        variant="outline"
        disabled={busy}
        onClick={() => {
          setCount(0);
          setRound(round + 1);
        }}
      >
        Again
      </Button>
    </div>
  );
}
