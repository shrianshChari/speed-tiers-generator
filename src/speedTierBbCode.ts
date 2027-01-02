import type { Species } from "@pkmn/dex";
import type { FormatSelection } from "./dex";
import {
  calculateSpeedChampions,
  calculateSpeedGen1,
  calculateSpeedGen3,
  convertColumnId,
} from "./speedCompute";
import { getColumns, type TierColumnId, type TierChecks } from "./tierColumn";
import type { CustomSpeedBuild } from "./components/CustomSpeedTable/CustomSpeedTable";

interface BbCodeRow {
  speed: number;
  name: string;
  bbcode: string;
}

function formatNature(nature: number): string {
  if (nature === 0.9) return "−Spe";
  if (nature === 1.1) return "+Spe";
  return "neutral";
}

function getStandardSpeed(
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

function getCustomSpeed(
  build: CustomSpeedBuild,
  format: FormatSelection,
  level: number,
): number | null {
  if (!build.species) return null;

  const baseSpeed = build.species.baseStats.spe;

  if (format === "champions") {
    return calculateSpeedChampions(
      baseSpeed,
      build.sp,
      build.nature,
      build.boost,
    );
  }

  if (format <= 2) {
    return calculateSpeedGen1(
      baseSpeed,
      level,
      build.statExp,
      build.dv,
    );
  }

  return calculateSpeedGen3(
    baseSpeed,
    build.iv,
    build.ev,
    level,
    build.nature,
    build.boost,
  );
}

export function buildSpeedTierBbCode(
  format: FormatSelection,
  level: number,
  species: Species[],
  checked: TierChecks,
  customBuilds: CustomSpeedBuild[],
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

  const standardRows: BbCodeRow[] = species.flatMap((pokemon) =>
    columns.flatMap((column) => {
      if (!checked[pokemon.id]?.[column.id]) return [];

      const scenario = convertColumnId(format, column.id);
      const speed = getStandardSpeed(pokemon, level, format, column.id);
      if (!scenario || speed === null) return [];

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
  );

  const customRows: BbCodeRow[] = customBuilds.flatMap((build) => {
    if (!build.species) return [];

    const speed = getCustomSpeed(build, format, level);
    if (speed === null) return [];

    const pokemon = build.species;
    const commonCells = [
      `[TH]${pokemon.name} :${pokemon.name.toLowerCase()}:[/TH]`,
      `[TD]${pokemon.baseStats.spe}[/TD]`,
    ];

    let cells: string[];

    if (format === "champions") {
      cells = [
        ...commonCells,
        `[TD]${build.sp}[/TD]`,
        `[TD]${formatNature(build.nature)}[/TD]`,
        `[TD]+${build.boost}[/TD]`,
        `[TD]${speed}[/TD]`,
      ];
    } else if (format <= 2) {
      cells = [
        ...commonCells,
        `[TD]${build.statExp}[/TD]`,
        `[TD]${build.dv}[/TD]`,
        `[TD]${speed}[/TD]`,
      ];
    } else {
      cells = [
        ...commonCells,
        `[TD]${build.iv}[/TD]`,
        `[TD]${build.ev}[/TD]`,
        `[TD]${formatNature(build.nature)}[/TD]`,
        `[TD]+${build.boost}[/TD]`,
        `[TD]${speed}[/TD]`,
      ];
    }

    return [{
      speed,
      name: pokemon.name,
      bbcode: `[TR]${cells.join("")}[/TR]`,
    }];
  });


  const bodyRows = [...standardRows, ...customRows]
    .toSorted((a, b) => b.speed - a.speed || a.name.localeCompare(b.name))
    .map((row) => row.bbcode);

  return `[CENTER][TABLE]\n${headerRow}\n${bodyRows.join("\n")}\n[/TABLE][/CENTER]`;
}
