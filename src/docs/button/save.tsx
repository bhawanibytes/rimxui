import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function SaveButton() {
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await new Promise((done) => setTimeout(done, 1500)); // your request
    setSaving(false);
  }

  return (
    <Button loading={saving} onClick={save}>
      Save changes
    </Button>
  );
}
