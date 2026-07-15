import { Label } from "@/components/ui/label";
import { RadioButton } from "@/components/ui/radio-button";

const plans = [
  { id: "solo", name: "Solo", text: "For your own work", price: "$0" },
  { id: "team", name: "Team", text: "Shared projects", price: "$12" },
  { id: "studio", name: "Studio", text: "Clients and invoices", price: "$29" },
];

export default function PlanPicker() {
  return (
    <fieldset className="grid w-full max-w-72 gap-2">
      <legend className="mb-2 font-semibold">Pick a plan</legend>
      {plans.map((plan) => (
        <Label
          key={plan.id}
          className="flex cursor-pointer gap-3 rounded-xl border bg-card p-3 has-checked:border-primary has-checked:bg-accent"
        >
          <RadioButton
            name="plan"
            value={plan.id}
            defaultChecked={plan.id === "team"}
          />
          <span className="flex-1">
            {plan.name}
            <span className="block font-normal text-muted-foreground">
              {plan.text}
            </span>
          </span>
          {plan.price}
        </Label>
      ))}
    </fieldset>
  );
}
