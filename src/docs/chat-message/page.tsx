import { ChatMessage } from "@/components/ui/chat-message";
import source from "@/components/ui/chat-message.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import ErrorExample from "./error";
import errorCode from "./error.tsx?raw";
import SourcesExample from "./sources";
import sourcesCode from "./sources.tsx?raw";

export default function ChatMessagePage() {
  return (
    <DocPage
      title="Chat message"
      lead="One question or one answer in a chat."
      name="chat-message"
    >
      <Playground
        options={{}}
        render={() => (
          <div className="grid w-full max-w-md gap-4">
            <ChatMessage from="user">When is it due?</ChatMessage>
            <ChatMessage from="assistant" copy="On 12 March.">
              On 12 March.
            </ChatMessage>
          </div>
        )}
        usage={() => `import { ChatMessage } from "@/components/ui/chat-message";

<ChatMessage from="user">When is it due?</ChatMessage>
<ChatMessage from="assistant" copy="On 12 March.">
  On 12 March.
</ChatMessage>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="Questions are short and answers can be long, so only questions get a bubble."
      >
        <Choice
          good={
            <div className="grid w-full gap-3">
              <ChatMessage from="user">When is it due?</ChatMessage>
              <ChatMessage from="assistant">On 12 March.</ChatMessage>
            </div>
          }
          goodText="The answer uses the full width"
          bad={
            <div className="grid w-full gap-3">
              <ChatMessage from="user">When is it due?</ChatMessage>
              <ChatMessage from="user" className="justify-items-start">
                On 12 March.
              </ChatMessage>
            </div>
          }
          badText="Two bubbles make long answers narrow"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="An answer with sources"
          text="The copied text has no numbers in it."
          code={sourcesCode}
        >
          <SourcesExample />
        </Example>
        <Example
          title="When it fails"
          text="Say what happened, and offer the next step in the same place."
          code={errorCode}
        >
          <ErrorExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <div> does."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option name="from" type='"user" | "assistant"' text="Who wrote it" />
          <Option
            name="copy"
            type="string"
            text="Shows a copy button, which copies this text. Give it the plain text or the Markdown"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Before each message, screen readers say “You said” or “Answer”."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the copy button</td>
          </tr>
          <tr>
            <td>
              <Key>Enter</Key> or <Key>Space</Key>
            </td>
            <td>Copies the text</td>
          </tr>
        </Table>
      </Section>
    </DocPage>
  );
}
