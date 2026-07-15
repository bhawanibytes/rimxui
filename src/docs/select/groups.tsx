import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export default function CityField() {
  return (
    <Label className="w-full max-w-60">
      Office
      <Select name="office" defaultValue="" required>
        <option value="" disabled>
          Choose a city
        </option>
        <optgroup label="India">
          <option>Gurgaon</option>
          <option>Jaipur</option>
        </optgroup>
        <optgroup label="Europe">
          <option>Berlin</option>
          <option>Lisbon</option>
        </optgroup>
      </Select>
    </Label>
  );
}
