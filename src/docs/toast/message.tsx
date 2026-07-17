import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function NewMessage() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Asha Rao", {
          description: "The posters are ready. Have a look?",
          action: { label: "Reply", onClick: () => {} }, // open the chat
        })
      }
    >
      Get a message
    </Button>
  );
}
