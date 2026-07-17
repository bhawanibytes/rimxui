import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast, Toaster } from "@/components/ui/toast";
import source from "@/components/ui/toast.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import MessageExample from "./message";
import messageCode from "./message.tsx?raw";
import UndoExample from "./undo";
import undoCode from "./undo.tsx?raw";

export default function ToastPage() {
  return (
    <DocPage
      title="Toast"
      lead="Says what just happened, and goes away again."
      name="toast"
      author={{ name: "Pawan Prajapat", github: "Pawan-Prajapat" }}
    >
      <Playground
        options={{ variant: ["default", "success", "error"] }}
        render={(props) => (
          <>
            <Button onClick={() => toast("Invoice sent", props)}>
              Send invoice
            </Button>
            <Toaster />
          </>
        )}
        usage={(props) => `// Once, at the end of your app
import { Toaster } from "@/components/ui/toast";

<Toaster />

// Anywhere
import { toast } from "@/components/ui/toast";

toast("Invoice sent"${props && `, { ${props.trim().replace("=", ": ")} }`});`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="It disappears after 5 seconds, so nothing important should be only here."
      >
        <Choice
          good={<Button>Send invoice</Button>}
          goodText="After an action: “Invoice sent”"
          bad={
            <div className="grid w-full max-w-52 gap-1.5">
              <Input aria-label="Email" defaultValue="asha" aria-invalid />
            </div>
          }
          badText="For a wrong field, write it next to the field"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="With undo"
          text="Faster than asking “Are you sure?” every time."
          code={undoCode}
        >
          <UndoExample />
        </Example>
        <Example
          title="A message from someone"
          text="With a second line and an answer button."
          code={messageCode}
        >
          <MessageExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="These go in the second part of toast(). Toaster takes everything a normal <div> does."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option
            name="variant"
            type='"default" | "success" | "error"'
            text="A sign in front. Errors stay until someone closes them"
            initial='"default"'
          />
          <Option name="description" type="string" text="A second line" />
          <Option
            name="action"
            type="{ label: string; onClick: () => void }"
            text="One button, for example “Undo”"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="Screen readers read the message without moving the focus."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>
              Reaches the buttons of a message. It waits while the focus is
              inside
            </td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          It also waits while the mouse is over it.
        </p>
      </Section>
    </DocPage>
  );
}
