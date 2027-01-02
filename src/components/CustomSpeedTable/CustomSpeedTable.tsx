import type { Species } from "@pkmn/dex";
import type { FormatSelection } from "../../dex";
import { type SpeedNature, type SpeedBoost, calculateSpeedGen3, calculateSpeedChampions, calculateSpeedGen1 } from "../../speedCompute";
import PokemonSelect from "../PokemonSelect";
import TrashCan from "../TrashCan";

import './CustomSpeedTable.css';

export interface CustomSpeedBuild {
  id: string;
  species: Species | null;
  dv: number;
  statExp: number;
  iv: number;
  ev: number;
  sp: number;
  nature: SpeedNature;
  boost: SpeedBoost;
};

function createBuild(): CustomSpeedBuild {
  return {
    id: crypto.randomUUID(), // Technically UUIDs aren't necessary but are fine for grabbing random values
    species: null,
    dv: 15,
    statExp: 65535,
    iv: 31,
    ev: 0,
    sp: 0,
    nature: 1,
    boost: 0
  };
}

function getSpeed(
  build: CustomSpeedBuild,
  format: FormatSelection,
  level: number,
): number | null {
  if (!build.species) return null;

  const baseSpeed = build.species.baseStats.spe;

  if (format === 'champions') {
    return calculateSpeedChampions(baseSpeed, build.sp, build.nature, build.boost);
  }

  if (format <= 2) {
    return calculateSpeedGen1(baseSpeed, level, build.statExp, build.dv);
  }

  return calculateSpeedGen3(baseSpeed, build.iv, build.ev, level, build.nature, build.boost);
}

interface CustomSpeedTableProps {
  format: FormatSelection;
  level: number;
  rows: CustomSpeedBuild[];
  onRowsChange: (rows: CustomSpeedBuild[]) => void;
}

export default function CustomSpeedTable({
  format,
  level,
  rows,
  onRowsChange,
}: CustomSpeedTableProps) {
  const updateBuild = (id: string, changes: Partial<CustomSpeedBuild>) => {
    onRowsChange(
      rows.map(row => (row.id === id ? { ...row, ...changes } : row))
    );
  };

  const removeBuild = (id: string) => {
    onRowsChange(rows.filter(row => row.id !== id));
  };

  return <section>
    <h2>Part 2: Non-Standard Speed Thresholds</h2>

    <button
      type="button"
      onClick={() => onRowsChange([...rows, createBuild()])}
    >Add set</button>

    <div className="speed-tier-table-wrapper">
      <table className="speed-tier-table">
        <thead><tr>
          <th>Pokemon</th>
          <th>Base Speed</th>

          {format === 'champions' && (
            <>
              <th>SPs</th>
              <th>Nature</th>
              <th>Boost</th>
            </>
          )}
          {format !== 'champions' && format <= 2 && (
            <>
              <th>DVs</th>
              <th>Stat Exp</th>
            </>
          )}
          {format !== 'champions' && format >= 3 && (
            <>
              <th>IVs</th>
              <th>EVs</th>
              <th>Nature</th>
              <th>Boost</th>
            </>
          )}
          <th>Speed</th>
        </tr></thead>
        <tbody>
          {rows.map(row => {
            const speed = getSpeed(row, format, level);

            return (
              <tr key={row.id}>
                <td>
                  <PokemonSelect
                    format={format}
                    species={row.species}
                    onChange={(species) => updateBuild(row.id, { species })}
                  />
                </td>
                <td>{row.species?.baseStats.spe ?? "-"}</td>
                {format === "champions" && <>
                  <td>
                    <input
                      aria-label={`${row.species?.name ?? "Pokemon"} SPs`}
                      type="number"
                      min={0}
                      max={32}
                      step={1}
                      value={row.sp}
                      onChange={event => updateBuild(row.id, {sp: Number(event.currentTarget.value)})}
                    />
                  </td>
                  <td>
                    <select
                      aria-label={`${row.species?.name ?? "Pokemon"} nature`}
                      value={row.nature}
                      onChange={event =>
                        updateBuild(row.id,
                          { nature: Number(event.currentTarget.value) as SpeedNature }
                        )
                      }
                    >
                      <option value={0.9}>-Spe</option>
                      <option value={1}>neutral</option>
                      <option value={1.1}>+Spe</option>
                    </select>
                  </td>
                  <td>
                    <select
                      aria-label={`${row.species?.name ?? "Pokemon"} boost`}
                      value={row.boost}
                      onChange={event =>
                        updateBuild(row.id,
                          { boost: Number(event.currentTarget.value) as SpeedBoost }
                        )
                      }
                    >
                      <option value={0}>+0</option>
                      <option value={1}>+1</option>
                      <option value={2}>+2</option>
                    </select>
                  </td>
                </>}
                {format !== "champions" && format >= 3 && <>
                  <td>
                    <input
                      aria-label={`${row.species?.name ?? "Pokemon"} IVs`}
                      type="number"
                      min={0}
                      max={31}
                      step={1}
                      value={row.iv}
                      onChange={event => updateBuild(row.id, {iv: Number(event.currentTarget.value)})}
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`${row.species?.name ?? "Pokemon"} EVs`}
                      type="number"
                      min={0}
                      max={252}
                      step={4}
                      value={row.ev}
                      onChange={event => updateBuild(row.id, {ev: Number(event.currentTarget.value)})}
                    />
                  </td>
                  <td>
                    <select
                      aria-label={`${row.species?.name ?? "Pokemon"} nature`}
                      value={row.nature}
                      onChange={event =>
                        updateBuild(row.id,
                          { nature: Number(event.currentTarget.value) as SpeedNature }
                        )
                      }
                    >
                      <option value={0.9}>-Spe</option>
                      <option value={1}>neutral</option>
                      <option value={1.1}>+Spe</option>
                    </select>
                  </td>
                  <td>
                    <select
                      aria-label={`${row.species?.name ?? "Pokemon"} boost`}
                      value={row.boost}
                      onChange={event =>
                        updateBuild(row.id,
                          { boost: Number(event.currentTarget.value) as SpeedBoost }
                        )
                      }
                    >
                      <option value={0}>+0</option>
                      <option value={1}>+1</option>
                      <option value={2}>+2</option>
                    </select>
                  </td>
                </>}
                {format !== "champions" && format <= 2 && <>
                  <td>
                    <input
                      aria-label={`${row.species?.name ?? "Pokemon"} DVs`}
                      type="number"
                      min={0}
                      max={15}
                      step={1}
                      value={row.dv}
                      onChange={event => updateBuild(row.id, {dv: Number(event.currentTarget.value)})}
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`${row.species?.name ?? "Pokemon"} Stat Exp`}
                      type="number"
                      min={0}
                      max={65535}
                      step={1}
                      value={row.statExp}
                      onChange={event => updateBuild(row.id, {statExp: Number(event.currentTarget.value)})}
                    />
                  </td>
                  <td>
                    <select
                      aria-label={`${row.species?.name ?? "Pokemon"} nature`}
                      value={row.nature}
                      onChange={event =>
                        updateBuild(row.id,
                          { nature: Number(event.currentTarget.value) as SpeedNature }
                        )
                      }
                    >
                      <option value={0.9}>-Spe</option>
                      <option value={1}>neutral</option>
                      <option value={1.1}>+Spe</option>
                    </select>
                  </td>
                  <td>
                    <select
                      aria-label={`${row.species?.name ?? "Pokemon"} boost`}
                      value={row.boost}
                      onChange={event =>
                        updateBuild(row.id,
                          { boost: Number(event.currentTarget.value) as SpeedBoost }
                        )
                      }
                    >
                      <option value={0}>+0</option>
                      <option value={1}>+1</option>
                      <option value={2}>+2</option>
                    </select>
                  </td>
                </>}


                <td>{speed ?? "-"}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => removeBuild(row.id)}
                    aria-label={`Remove ${row.species?.name ?? "custom build"}`}
                  >
                    <TrashCan />
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  </section>
}
