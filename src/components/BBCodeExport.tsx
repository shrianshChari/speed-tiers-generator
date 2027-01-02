import { useState } from "react";
import { type FormatSelection } from "../dex";
import { type TierChecks } from "../tierColumn";
import { type Species } from "@pkmn/dex";
import { buildSpeedTierBbCode } from "../speedTierBbCode";
import type { CustomSpeedBuild } from "./CustomSpeedTable/CustomSpeedTable";

interface BBCodeExportProps {
  format: FormatSelection;
  level: number;
  species: Species[];
  checked: TierChecks;
  customBuilds: CustomSpeedBuild[];
}

export function BBCodeExport({
  format,
  level,
  species,
  checked,
  customBuilds,
}: BBCodeExportProps) {
  const [output, setOutput] = useState("");

  const generateBbCode = () => {
    setOutput(
      buildSpeedTierBbCode(format, level, species, checked, customBuilds)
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
