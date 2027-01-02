import type { Species } from "@pkmn/dex";
import type { FormatSelection } from "../../dex";
import { type TierChecks, type TierColumnId, getColumns } from "../../tierColumn";
import './SpeedTierTable.css';
import TrashCan from "../TrashCan";


interface SpeedTierTableProps {
  format: FormatSelection;
  species: Species[];
  checked: TierChecks;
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
                  <TrashCan />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
