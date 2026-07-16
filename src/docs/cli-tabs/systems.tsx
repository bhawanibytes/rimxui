import { CliTabs } from "@/components/ui/cli-tabs";

export default function InstallNode() {
  return (
    <CliTabs
      commands={{
        macOS: "brew install node",
        Windows: "winget install OpenJS.NodeJS.LTS",
        Ubuntu: "sudo apt install nodejs npm",
      }}
    />
  );
}
