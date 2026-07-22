import { useState } from "react";
import { X } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { PromptBox } from "@/components/ui/prompt-box";

export default function AskAboutFiles() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="grid w-full gap-2">
      <div className="flex flex-wrap gap-1.5">
        {files.map((file, index) => (
          <Chip key={index}>
            <span className="max-w-40 truncate">{file.name}</span>
            <button
              type="button"
              aria-label={`Remove ${file.name}`}
              onClick={() => setFiles(files.filter((other) => other !== file))}
            >
              <X />
            </button>
          </Chip>
        ))}
      </div>
      <PromptBox
        placeholder="Ask about these files"
        onAttach={(added) => setFiles([...files, ...added])}
        onSend={() => setFiles([])} // send the text and the files here
      />
    </div>
  );
}
