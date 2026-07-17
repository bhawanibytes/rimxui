import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalDescription,
  ModalFooter,
  ModalTitle,
} from "@/components/ui/modal";

export default function DeleteProject() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Delete project
      </Button>
      <Modal open={open} onClose={close}>
        <ModalTitle>Delete “Posters”?</ModalTitle>
        <ModalDescription>
          All 12 files will be gone. You can't undo this.
        </ModalDescription>
        <ModalFooter>
          <Button variant="outline" onClick={close}>
            Keep it
          </Button>
          <Button variant="destructive" onClick={close}>
            Delete project
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
