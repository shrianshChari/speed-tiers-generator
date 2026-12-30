import Select, { type SingleValue } from "react-select";
import type { FormatSelection } from "../dex";

interface FormatOption {
  value: FormatSelection;
  label: string;
};

const FORMAT_OPTIONS: FormatOption[] = [
  { value: 'champions', label: 'Champions' },
  { value: 9, label: 'Gen 9 (SV)' },
  { value: 8, label: 'Gen 8 (SS)' },
  { value: 7, label: 'Gen 7 (USUM)' },
  { value: 6, label: 'Gen 6 (ORAS)' },
  { value: 5, label: 'Gen 5 (BW)' },
  { value: 4, label: 'Gen 4 (HGSS)' },
  { value: 3, label: 'Gen 3 (ADV)' },
  { value: 2, label: 'Gen 2 (GSC)' },
  { value: 1, label: 'Gen 1 (RBY)' },
];

interface FormatSelectionProps {
  value: FormatSelection;
  onChange: (format: FormatSelection) => void;
};

export default function GenerationSelect({ value, onChange }: FormatSelectionProps) {
  const selectedOption = FORMAT_OPTIONS.find((opt) => opt.value === value) ??
    FORMAT_OPTIONS[0];

  const handleChange = (selected: SingleValue<FormatOption>) => {
    if (selected) {
      onChange(selected.value);
    }
  };

  return <Select<FormatOption, false>
    options={FORMAT_OPTIONS}
    value={selectedOption}
    onChange={handleChange}
    isSearchable={false}
  />
}
