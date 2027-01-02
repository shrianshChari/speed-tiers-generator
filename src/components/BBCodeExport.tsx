import { useState } from "react";
import { type FormatSelection } from "../dex";
import { type TierChecks } from "../tierColumn";
import { type Species } from "@pkmn/dex";
import { buildSpeedTierBbCode } from "../speedTierBbCode";

interface BBCodeExportProps {
  format: FormatSelection;
  level: number;
  species: Species[];
  checked: TierChecks;
}

export function BBCodeExport({
  format,
  level,
  species,
  checked,
}: BBCodeExportProps) {
  const [output, setOutput] = useState("");

  const generateBbCode = () => {
    setOutput(
      buildSpeedTierBbCode(format, level, species, checked)
    );
  };

  return <section>
    <button type="button" onClick={generateBbCode}>Generate BBCode</button>

    <br />

    <textarea
      aria-label={output.length > 0 ? "Generated BBCode" : "Empty"}
      value={output}
      readOnly
      rows={12}
      spellCheck={false}
    />
  </section>
}
