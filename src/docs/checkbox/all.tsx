import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const files = ["Invoice.pdf", "Logo.svg", "Notes.txt"];

export default function FileList() {
  const [chosen, setChosen] = useState(["Logo.svg"]);
  const all = chosen.length === files.length;

  return (
    <div className="grid gap-3">
      <Label className="flex items-center gap-2.5">
        <Checkbox
          checked={all}
          ref={(box) => {
            if (box) box.indeterminate = chosen.length > 0 && !all;
          }}
          onChange={() => setChosen(all ? [] : files)}
        />
        All files
      </Label>
      {files.map((file) => (
        <Label key={file} className="ml-7 flex items-center gap-2.5">
          <Checkbox
            checked={chosen.includes(file)}
            onChange={(event) =>
              setChosen(
                event.target.checked
                  ? [...chosen, file]
                  : chosen.filter((name) => name !== file),
              )
            }
          />
          {file}
        </Label>
      ))}
    </div>
  );
}
