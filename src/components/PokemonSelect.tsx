import Select, { type SingleValue } from "react-select";
import { getDex, type FormatSelection } from "../dex";
import type { Species } from "@pkmn/dex";

interface PokemonOption {
  value: Species;
  label: string;
};

interface PokemonSelectionProps {
  format: FormatSelection;
  species: Species | null
  onChange: (format: Species) => void;
};

export default function PokemonSelect({ format, species, onChange }: PokemonSelectionProps) {
  const dex = getDex(format);
  const POKEMON_OPTIONS: PokemonOption[] = dex.species.all()
    .filter(specie => !specie.isCosmeticForme) // Removes Alcremie formes and the like
    .filter(specie => format !== 'champions' ? specie.gen <= format : true) // Removes future Pokemon from past formats
    .filter(specie => specie.isNonstandard !== 'Custom') // Removes Pokestar stuff from Gen 6+
    .toSorted((a, b) => a.name.localeCompare(b.name))
    .map(species => ({
      value: species,
      label: species.name,
    })
    );

  const selectedOption = POKEMON_OPTIONS.find((opt) => opt.label === species?.name) ?? null;

  const handleChange = (selected: SingleValue<PokemonOption>) => {
    if (selected) {
      onChange(selected.value);
    }
  };

  return <Select<PokemonOption, false>
    id={crypto.randomUUID()}
    options={POKEMON_OPTIONS}
    value={selectedOption}
    onChange={handleChange}
    menuPortalTarget={document.body}
    menuPosition="fixed"
    styles={{
      menuPortal: base => ({
        ...base,
        zIndex: 9999,
      })
    }}
  />
}
