import type { FormatSelection } from "./dex";

export type TierColumnId =
  | "max-stat-exp"
  | "0-iv-minus-speed"
  | "31-iv-minus-speed"
  | "31-iv-neutral"
  | "252-ev-neutral"
  | "252-ev-plus-speed"
  | "252-ev-neutral-plus-one"
  | "252-ev-plus-speed-plus-one"
  | "252-ev-neutral-plus-two"
  | "252-ev-plus-speed-plus-two"
  | "0-sp-minus-speed"
  | "0-sp-neutral"
  | "32-sp-neutral"
  | "32-sp-plus-speed"
  | "32-sp-neutral-plus-one"
  | "32-sp-plus-speed-plus-one"
  | "32-sp-neutral-plus-two"
  | "32-sp-plus-speed-plus-two";

export interface TierColumn {
  id: TierColumnId;
  label: string;
}

export type TierChecks = Record<
  string,
  Partial<Record<TierColumnId, boolean>>
>;

const GEN_1_2_COLUMNS: TierColumn[] = [
  { id: "max-stat-exp", label: "Max Stat Exp" },
];

const GEN_3_9_COLUMNS: TierColumn[] = [
  { id: "0-iv-minus-speed", label: "0 IV, −Spe" },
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
  { id: "0-sp-minus-speed", label: "0 SPs, −Spe" },
  { id: "0-sp-neutral", label: "0 SPs, neutral" },
  { id: "32-sp-neutral", label: "32 SPs, neutral" },
  { id: "32-sp-plus-speed", label: "32 SPs, +Spe" },
  { id: "32-sp-neutral-plus-one", label: "32 SPs, neutral, +1" },
  { id: "32-sp-plus-speed-plus-one", label: "32 SPs, +Spe, +1" },
  { id: "32-sp-neutral-plus-two", label: "32 SPs, neutral, +2" },
  { id: "32-sp-plus-speed-plus-two", label: "32 SPs, +Spe, +2" },
];

export function getColumns(format: FormatSelection): TierColumn[] {
  if (format === "champions") return CHAMPIONS_COLUMNS;
  if (format <= 2) return GEN_1_2_COLUMNS;
  return GEN_3_9_COLUMNS;
}
