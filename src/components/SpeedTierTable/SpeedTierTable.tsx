import type { Species } from "@pkmn/dex";
import type { FormatSelection } from "../../dex";
import './SpeedTierTable.css';

export type TierColumnId =
  | "max-stat-exp"
  | "zero-iv-minus-speed"
  | "31-iv-minus-speed"
  | "31-iv-neutral"
  | "252-ev-neutral"
  | "252-ev-plus-speed"
  | "252-ev-neutral-plus-one"
  | "252-ev-plus-speed-plus-one"
  | "252-ev-neutral-plus-two"
  | "252-ev-plus-speed-plus-two"
  | "32-sp-neutral"
  | "32-sp-plus-speed"
  | "32-sp-neutral-plus-one"
  | "32-sp-plus-speed-plus-one"
  | "32-sp-neutral-plus-two"
  | "32-sp-plus-speed-plus-two";

interface TierColumn {
  id: TierColumnId;
  label: string;
}

const GEN_1_2_COLUMNS: TierColumn[] = [
  { id: "max-stat-exp", label: "Max Stat Exp" },
];

const GEN_3_9_COLUMNS: TierColumn[] = [
  { id: "zero-iv-minus-speed", label: "0 IV, −Spe" },
  { id: "31-iv-minus-speed", label: "31 IV, −Spe" },
  { id: "31-iv-neutral", label: "31 IV, neutral" },
  { id: "252-ev-neutral", label: "252 EVs, neutral" },
  { id: "252-ev-plus-speed", label: "252 EVs, +Spe" },
  { id: "252-ev-neutral-plus-one", label: "252 EVs, neutral, +1" },
  { id: "252-ev-plus-speed-plus-one", label: "252 EVs, +Spe, +1" },
  { id: "252-ev-neutral-plus-two", label: "252 EVs, neutral, +2" },
  { id: "252-ev-plus-speed-plus-two", label: "252 EVs, +Spe, +2" },
];

const CHAMPIONS_COLUMNS: TierColumn[] = [
  { id: "zero-iv-minus-speed", label: "0 IV, −Spe" },
  { id: "31-iv-minus-speed", label: "31 IV, −Spe" },
  { id: "31-iv-neutral", label: "31 IV, neutral" },
  { id: "32-sp-neutral", label: "32 SPs, neutral" },
  { id: "32-sp-plus-speed", label: "32 SPs, +Spe" },
  { id: "32-sp-neutral-plus-one", label: "32 SPs, neutral, +1" },
  { id: "32-sp-plus-speed-plus-one", label: "32 SPs, +Spe, +1" },
  { id: "32-sp-neutral-plus-two", label: "32 SPs, neutral, +2" },
  { id: "32-sp-plus-speed-plus-two", label: "32 SPs, +Spe, +2" },
];

function getColumns(format: FormatSelection): TierColumn[] {
  if (format === "champions") return CHAMPIONS_COLUMNS;
  if (format <= 2) return GEN_1_2_COLUMNS;
  return GEN_3_9_COLUMNS;
}

interface SpeedTierTableProps {
  format: FormatSelection;
  species: Species[];
  checked: Record<string, Partial<Record<TierColumnId, boolean>>>;
  onToggle: (
    speciesId: string,
    columnId: TierColumnId,
    checked: boolean,
  ) => void;
  onRemove: (speciesId: string) => void;
}

export function SpeedTierTable({
  format,
  species,
  checked,
  onToggle,
  onRemove,
}: SpeedTierTableProps) {
  const columns = getColumns(format);

  return (
    <div className="speed-tier-table-wrapper">
      <table className="speed-tier-table">
        <thead>
          <tr>
            <th scope="col">Pokemon</th>
            <th scope="col">Base Speed</th>
            {columns.map((column) => (
              <th scope="col" key={column.id}>
                {column.label}
              </th>
            ))}
            <th scope="col"></th>
          </tr>
        </thead>

        <tbody>
          {species.map((pokemon) => (
            <tr key={pokemon.id}>
              <th scope="row">{pokemon.name}</th>
              <td>{pokemon.baseStats.spe}</td>

              {columns.map((column) => (
                <td key={column.id}>
                  <input
                    type="checkbox"
                    checked={checked[pokemon.id]?.[column.id] ?? false}
                    onChange={(event) =>
                      onToggle(
                        pokemon.id,
                        column.id,
                        event.currentTarget.checked,
                      )
                    }
                    aria-label={`${pokemon.name}: include in ${column.label} tier`}
                  />
                </td>
              ))}
              <td>
                <button
                  type="button"
                  onClick={() => onRemove(pokemon.id)}
                  aria-label={`Remove ${pokemon.name} from the table.`}
                >
                  { /* This apparently makes a trash can icon. */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="m19 6-1 14H6L5 6" />
                    <path d="M10 11v5M14 11v5" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
