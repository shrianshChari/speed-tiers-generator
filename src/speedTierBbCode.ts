import type { Species } from "@pkmn/dex";
import type { FormatSelection } from "./dex";
import {
  calculateSpeedChampions,
  calculateSpeedGen1,
  calculateSpeedGen3,
  convertColumnId,
} from "./speedCompute";
import { getColumns, type TierColumnId, type TierChecks } from "./tierColumn";

function formatNature(nature: number): string {
  if (nature === 0.9) return "−Spe";
  if (nature === 1.1) return "+Spe";
  return "neutral";
}

function getSpeed(
  pokemon: Species,
  level: number,
  format: FormatSelection,
  id: TierColumnId,
): number | null {
  const scenario = convertColumnId(format, id);
  if (!scenario) return null;

  const baseSpeed = pokemon.baseStats.spe;

  switch (scenario.kind) {
    case "gen1-2":
      return calculateSpeedGen1(
        baseSpeed,
        level,
        scenario.statExp,
      );

    case "gen3-9":
      return calculateSpeedGen3(
        baseSpeed,
        scenario.iv,
        scenario.ev,
        level,
        scenario.nature,
        scenario.boost,
      );

    case "champions":
      return calculateSpeedChampions(
        baseSpeed,
        scenario.sp,
        scenario.nature,
        scenario.boost,
      );
  }
}

export function buildSpeedTierBbCode(
  format: FormatSelection,
  level: number,
  species: Species[],
  checked: TierChecks,
): string {
  const columns = getColumns(format);
  const headers =
    format === "champions"
      ? ["Pokemon", "Base Speed", "SP", "Nature", "Boost", "Speed"]
      : format <= 2
        ? ["Pokemon", "Base Speed", "Stat Exp", "DV", "Speed"]
        : ["Pokemon", "Base Speed", "IV", "EV", "Nature", "Boost", "Speed"];

  const headerRow = `[TR]${headers
    .map((header) => `[TH]${header}[/TH]`)
    .join("")}[/TR]`;

  const bodyRows = species
    .flatMap((pokemon) =>
      columns.flatMap((column) => {
        if (!checked[pokemon.id]?.[column.id]) return [];

        const scenario = convertColumnId(format, column.id);
        if (!scenario) return [];

        const speed = getSpeed(pokemon, level, format, column.id);
        if (speed === null) return [];

        const commonCells = [
          `[TH]${pokemon.name} :${pokemon.name.toLowerCase()}:[/TH]`,
          `[TD]${pokemon.baseStats.spe}[/TD]`,
        ];

        let cells: string[];

        if (scenario.kind === "gen1-2") {
          cells = [
            ...commonCells,
            `[TD]${scenario.statExp}[/TD]`,
            `[TD]15[/TD]`,
            `[TD]${speed}[/TD]`,
          ];
        } else if (scenario.kind === "gen3-9") {
          cells = [
            ...commonCells,
            `[TD]${scenario.iv}[/TD]`,
            `[TD]${scenario.ev}[/TD]`,
            `[TD]${formatNature(scenario.nature)}[/TD]`,
            `[TD]+${scenario.boost}[/TD]`,
            `[TD]${speed}[/TD]`,
          ];
        } else {
          cells = [
            ...commonCells,
            `[TD]${scenario.sp}[/TD]`,
            `[TD]${formatNature(scenario.nature)}[/TD]`,
            `[TD]+${scenario.boost}[/TD]`,
            `[TD]${speed}[/TD]`,
          ];
        }

        return [{
          speed,
          name: pokemon.name,
          bbcode: `[TR]${cells.join("")}[/TR]`,
        }];
      }),
    )
    .toSorted((a, b) => b.speed - a.speed || a.name.localeCompare(b.name))
    .map((row) => row.bbcode);

  return `[CENTER][TABLE]\n${headerRow}\n${bodyRows.join("\n")}\n[/TABLE][/CENTER]`;
}
