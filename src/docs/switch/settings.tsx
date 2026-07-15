import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const settings = [
  { id: "mentions", name: "Mentions", on: true },
  { id: "files", name: "New files", on: true },
  { id: "summary", name: "Weekly summary", on: false },
];

export default function NotificationSettings() {
  return (
    <div className="grid w-full max-w-60 gap-4">
      {settings.map((setting) => (
        <Label
          key={setting.id}
          className="flex cursor-pointer items-center justify-between"
        >
          {setting.name}
          <Switch
            defaultChecked={setting.on}
            onChange={(event) => {
              console.log(setting.id, event.target.checked); // save it here
            }}
          />
        </Label>
      ))}
    </div>
  );
}
