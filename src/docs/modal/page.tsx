import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Modal,
  ModalDescription,
  ModalFooter,
  ModalTitle,
} from "@/components/ui/modal";
import source from "@/components/ui/modal.tsx?raw";
import { Choice } from "@/site/Choice";
import { DocPage, Section } from "@/site/DocPage";
import { Example } from "@/site/Example";
import { Playground } from "@/site/Playground";
import { Key, Option, Table } from "@/site/Table";
import DeleteExample from "./delete";
import deleteCode from "./delete.tsx?raw";
import FormExample from "./form";
import formCode from "./form.tsx?raw";

export default function ModalPage() {
  return (
    <DocPage
      title="Modal"
      lead="Asks for one decision before people go on."
      name="modal"
      author={{ name: "Pawan Prajapat", github: "Pawan-Prajapat" }}
    >
      <Playground
        options={{}}
        render={() => <ModalDemo />}
        usage={() => `import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalDescription,
  ModalFooter,
  ModalTitle,
} from "@/components/ui/modal";

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Publish</Button>

<Modal open={open} onClose={() => setOpen(false)}>
  <ModalTitle>Publish now?</ModalTitle>
  <ModalDescription>Everyone with the link can see it.</ModalDescription>
  <ModalFooter>
    <Button variant="ghost" onClick={() => setOpen(false)}>Not yet</Button>
    <Button onClick={() => setOpen(false)}>Publish</Button>
  </ModalFooter>
</Modal>`}
        source={source}
      />
      <Section
        title="Choose the right one"
        intro="It stops everything else, so use it rarely."
      >
        <Choice
          good={
            <Card className="w-full max-w-56">
              <CardHeader>
                <CardTitle>Delete “Posters”?</CardTitle>
              </CardHeader>
              <CardContent>You can't undo this.</CardContent>
              <CardFooter>
                <Button size="sm" variant="outline">
                  Keep it
                </Button>
                <Button size="sm" variant="destructive">
                  Delete
                </Button>
              </CardFooter>
            </Card>
          }
          goodText="A decision that can't be undone"
          bad={
            <Card className="w-full max-w-56">
              <CardHeader>
                <CardTitle>Saved</CardTitle>
              </CardHeader>
              <CardContent>Your changes were saved.</CardContent>
              <CardFooter>
                <Button size="sm">OK</Button>
              </CardFooter>
            </Card>
          }
          badText="Nothing to decide. Use a Toast"
        />
      </Section>
      <Section title="Examples" intro="Common jobs, ready to copy.">
        <Example
          title="Ask before deleting"
          text="The safe button comes first, so it gets the focus."
          code={deleteCode}
        >
          <DeleteExample />
        </Example>
        <Example
          title="A short form"
          text="Enter saves and closes it."
          code={formCode}
        >
          <FormExample />
        </Example>
      </Section>
      <Section
        title="Options"
        intro="It also takes everything a normal <dialog> does."
      >
        <Table head={["Name", "What it does", "Default"]}>
          <Option name="open" type="boolean" text="Shows or hides it" />
          <Option
            name="onClose"
            type="() => void"
            text="Runs after Escape or a click outside. Set open to false here"
          />
          <Option
            name="className"
            type="string"
            text="“max-w-2xl” makes it wider"
          />
        </Table>
      </Section>
      <Section
        title="Keyboard and screen readers"
        intro="The browser keeps the focus inside, and gives it back when the modal closes."
      >
        <Table head={["Key", "What happens"]}>
          <tr>
            <td>
              <Key>Tab</Key>
            </td>
            <td>Moves through the modal, not the page behind it</td>
          </tr>
          <tr>
            <td>
              <Key>Esc</Key>
            </td>
            <td>Closes it</td>
          </tr>
        </Table>
        <p className="mt-4 text-muted-foreground">
          Always add a ModalTitle. Screen readers say it when the modal opens.
        </p>
      </Section>
    </DocPage>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Publish</Button>
      <Modal open={open} onClose={close}>
        <ModalTitle>Publish now?</ModalTitle>
        <ModalDescription>Everyone with the link can see it.</ModalDescription>
        <ModalFooter>
          <Button variant="ghost" onClick={close}>
            Not yet
          </Button>
          <Button onClick={close}>Publish</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
