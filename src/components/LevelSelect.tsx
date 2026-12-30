import Select, { type SingleValue } from "react-select";

interface LevelOption {
  value: number;
  label: string;
};

const LEVEL_OPTIONS: LevelOption[] = [
  { value: 100, label: '100' },
  { value: 50, label: '50' },
  { value: 5, label: '5' },
];

interface LevelSelectionProps {
  value: number;
  onChange: (format: number) => void;
};

export default function LevelSelect({ value, onChange }: LevelSelectionProps) {
  const selectedOption = LEVEL_OPTIONS.find((opt) => opt.value === value) ??
    LEVEL_OPTIONS[0];

  const handleChange = (selected: SingleValue<LevelOption>) => {
    if (selected) {
      onChange(selected.value);
    }
  };

  return <Select<LevelOption, false>
    options={LEVEL_OPTIONS}
    value={selectedOption}
    onChange={handleChange}
    isSearchable={false}
  />
}
