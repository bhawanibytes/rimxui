import { PromptBox } from "@/components/ui/prompt-box";
import source from "@/components/ui/prompt-box.tsx?raw";
import { Code } from "@/site/Code";
import { CopyButton } from "@/site/CopyButton";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import ChatExample from "./chat";
import chatCode from "./chat.tsx?raw";
import FilesExample from "./files";
import filesCode from "./files.tsx?raw";

const aiSdkCode = `"use client";

import { useChat } from "@ai-sdk/react";
import { ChatMessage } from "@/components/ui/chat-message";
import { PromptBox } from "@/components/ui/prompt-box";
import { StreamingAnswer } from "@/components/ui/streaming-answer";

export function Chat() {
  const { messages, sendMessage, status, stop } = useChat();
  const busy = status === "submitted" || status === "streaming";

  return (
    <div className="grid gap-4">
      {messages.map((message) => {
        const text = message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join("");
        const writing = busy && message === messages[messages.length - 1];

        return message.role === "user" ? (
          <ChatMessage key={message.id} from="user">
            {text}
          </ChatMessage>
        ) : (
          <ChatMessage
            key={message.id}
            from="assistant"
            copy={writing ? undefined : text}
          >
            <StreamingAnswer text={text} busy={writing} />
          </ChatMessage>
        );
      })}
      <PromptBox
        placeholder="Ask anything"
        busy={busy}
        onSend={(text) => sendMessage({ text })}
        onStop={stop}
      />
    </div>
  );
}`;

export default function PromptBoxPage() {
  return (
    <DocPage
      title="Prompt box"
      lead="Where people write to an AI. It grows with the text and turns into a stop button while the answer arrives."
      name="prompt-box"
    >
      <Playground
        options={{ busy: false, disabled: false }}
        render={(props) => (
          <PromptBox
            {...props}
            placeholder="Ask about your files"
            onSend={() => {}}
            className="max-w-md"
          />
        )}
        usage={(
          props,
        ) => `import { PromptBox } from "@/components/ui/prompt-box";

<PromptBox${props}
  placeholder="Ask about your files"
  onSend={(text) => ask(text)}
  onStop={stop}
/>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="The hint is the first thing people read, so use it well."
      >
        <Choice
          good={
            <PromptBox placeholder="Ask about your files" onSend={() => {}} />
          }
          goodText="It says what the AI knows about"
          bad={<PromptBox placeholder="Type here…" onSend={() => {}} />}
          badText="“Type here” helps nobody get started"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="With an answer"
          text="Write something, and stop the answer halfway. This is sample text, no real AI."
          code={chatCode}
        >
          <ChatExample />
        </Example>
        <Example
          title="With files"
          text="The clip opens the file picker. You show the chosen files yourself."
          code={filesCode}
        >
          <FilesExample />
        </Example>
      </Section>
      <Section
        title="With the AI SDK"
        intro="The whole chat, with useChat from @ai-sdk/react."
      >
        <div className="relative overflow-hidden rounded-2xl border border-hair bg-sunk">
          <div className="max-h-[420px] overflow-auto px-[18px] py-4">
            <Code>{aiSdkCode}</Code>
          </div>
          <CopyButton
            text={aiSdkCode}
            label="Copy code"
            className="absolute top-2.5 right-2.5"
          />
        </div>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <textarea> does, such as placeholder and maxLength."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="onSend"
            type="(text: string) => void"
            text="Gets the text, and the box empties. Empty text is never sent"
          />
          <Option
            name="busy"
            type="boolean"
            text="An answer is arriving, and Send becomes Stop"
            initial="false"
          />
          <Option
            name="onStop"
            type="() => void"
            text="Runs when someone presses Stop"
          />
          <Option
            name="onAttach"
            type="(files: File[]) => void"
            text="Shows the paper clip, and gets the chosen files"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="The placeholder is also the name for screen readers. Give it an aria-label if that should be different."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Enter</Key>
            </td>
            <td>Sends the text</td>
          </tr>
          <tr>
            <td>
              <Key>Shift + Enter</Key>
            </td>
            <td>Starts a new line</td>
          </tr>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves to the paper clip, then to Send or Stop</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          While an answer arrives, Enter does nothing, so nobody stops it by
          accident.
        </p>
      </Section>
    </DocPage>
  );
}
