import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal, ModalFooter, ModalTitle } from "@/components/ui/modal";

export default function RenameFile() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Posters");

  return (
    <div className="grid justify-items-center gap-3 text-sm">
      {name}
      <Button variant="outline" onClick={() => setOpen(true)}>
        Rename
      </Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalTitle>Rename</ModalTitle>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setName(String(new FormData(event.currentTarget).get("name")));
            setOpen(false);
          }}
        >
          <Label>
            New name
            <Input name="name" defaultValue={name} required />
          </Label>
          <ModalFooter>
            <Button>Save</Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
