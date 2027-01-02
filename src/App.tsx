import { useState } from 'react'
import type { Species } from '@pkmn/dex';
import type { FormatSelection } from './dex';
import GenerationSelect from './components/GenerationSelect';
import PokemonSelect from './components/PokemonSelect';
import LevelSelect from './components/LevelSelect';
import { type TierChecks, type TierColumnId } from './tierColumn';
import { SpeedTierTable } from './components/SpeedTierTable/SpeedTierTable';
import { BBCodeExport } from './components/BBCodeExport';
import CustomSpeedTable, { type CustomSpeedBuild } from './components/CustomSpeedTable/CustomSpeedTable';

function App() {
  const [format, setFormat] = useState<FormatSelection>(9);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [level, setLevel] = useState<number>(100);
  const [tableSpecies, setTableSpecies] = useState<Species[]>([]);
  const [tierChecks, setTierChecks] = useState<TierChecks>({});
  const [customBuilds, setCustomBuilds] = useState<CustomSpeedBuild[]>([]);

  const handleGenChange = (newGen: FormatSelection) => {
    setFormat(newGen);
    setSelectedSpecies(null);
    if (newGen === 'champions') {
      setLevel(50);
    }
  };

  const addSelectedSpecies = () => {
    if (!selectedSpecies) return;

    setTableSpecies((current) =>
      current.some(pokemon => pokemon.id === selectedSpecies.id)
        ? current
        : [...current, selectedSpecies].toSorted((a, b) => (a.baseStats.spe - b.baseStats.spe) || (a.id.localeCompare(b.id))),
    );
  }

  const removeSpecies = (speciesId: string) => {
    setTableSpecies((current) =>
        current.filter((pokemon) => pokemon.id !== speciesId),
      );

      setTierChecks((current) => {
        const next = { ...current };
        delete next[speciesId];
        return next;
      });
  };

  const handleTierToggle = (speciesId: string, columnId: TierColumnId, isChecked: boolean) => {
    setTierChecks((current) => ({
      ...current,
      [speciesId]: {
        ...current[speciesId],
        [columnId]: isChecked,
      },
    }));
  };

  return (
    <main>
      <h1>Speed Tiers Generator</h1>
      <GenerationSelect value={format} onChange={handleGenChange} />

      <LevelSelect value={level} onChange={setLevel} />

      <hr />

      <section>
        <h2>Part 1: Standard Thresholds</h2>

        <PokemonSelect
          format={format}
          species={selectedSpecies}
          onChange={setSelectedSpecies}
        />

        <button
          type="button"
          onClick={addSelectedSpecies}
          disabled={!selectedSpecies}
        >
          Add Pokemon to table
        </button>

        <SpeedTierTable
          format={format}
          species={tableSpecies}
          checked={tierChecks}
          onToggle={handleTierToggle}
          onRemove={removeSpecies}
        />
      </section>

      <CustomSpeedTable
        format={format}
        level={level}
        rows={customBuilds}
        onRowsChange={setCustomBuilds}
      />

      <br />

      <BBCodeExport
        format={format}
        level={level}
        species={tableSpecies}
        checked={tierChecks}
        customBuilds={customBuilds}
      />
    </main>
  )
}

export default App;
