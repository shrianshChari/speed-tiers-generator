import type { FormatSelection } from "./dex";
import type { TierColumnId } from "./tierColumn";

export type SpeedNature = 0.9 | 1 | 1.1;
export type SpeedBoost = 0 | 1 | 2;

function applySpeedBoost(speed: number, boost: SpeedBoost): number {
  if (boost === 1) return Math.floor(3 * speed / 2);
  if (boost === 2) return 2 * speed;
  return speed;
}

export type TierScenario = {
    kind: "gen1-2";
    statExp: 65535;
  }
| {
    kind: "gen3-9";
    iv: number;
    ev: number;
    nature: SpeedNature;
    boost: SpeedBoost;
  }
| {
    kind: "champions";
    sp: number;
    nature: SpeedNature;
    boost: SpeedBoost;
};

export function convertColumnId(
  format: FormatSelection,
  id: TierColumnId
): TierScenario | null {
  if (format === 'champions') {
    switch (id) {
      case '0-sp-minus-speed':
        return { kind: 'champions', sp: 0, nature: 0.9, boost: 0 };
      case '0-sp-neutral':
        return { kind: 'champions', sp: 0, nature: 1, boost: 0 };
      case '32-sp-neutral':
        return { kind: 'champions', sp: 32, nature: 1, boost: 0 };
      case '32-sp-plus-speed':
        return { kind: 'champions', sp: 32, nature: 1.1, boost: 0 };
      case '32-sp-neutral-plus-one':
        return { kind: 'champions', sp: 32, nature: 1, boost: 1 };
      case '32-sp-plus-speed-plus-one':
        return { kind: 'champions', sp: 32, nature: 1.1, boost: 1 };
      case '32-sp-neutral-plus-two':
        return { kind: 'champions', sp: 32, nature: 1, boost: 2 };
      case '32-sp-plus-speed-plus-two':
        return { kind: 'champions', sp: 32, nature: 1.1, boost: 2 };
      default:
        return null;
    }
  }

  if (format <= 2) {
    if (id === 'max-stat-exp') return { kind: 'gen1-2', statExp: 65535 };
    return null
  }

  // Gens 3-9
  switch (id) {
    case "0-iv-minus-speed":
      return { kind: 'gen3-9', ev: 0, iv: 0, nature: 0.9, boost: 0 };
    case "31-iv-minus-speed":
      return { kind: 'gen3-9', ev: 0, iv: 31, nature: 0.9, boost: 0 };
    case "31-iv-neutral":
      return { kind: 'gen3-9', ev: 0, iv: 31, nature: 1, boost: 0 };
    case "252-ev-neutral":
      return { kind: 'gen3-9', ev: 252, iv: 31, nature: 1, boost: 0 };
    case "252-ev-plus-speed":
    return { kind: 'gen3-9', ev: 252, iv: 31, nature: 1.1, boost: 0 };
    case "252-ev-neutral-plus-one":
      return { kind: 'gen3-9', ev: 252, iv: 31, nature: 1, boost: 1 };
    case "252-ev-plus-speed-plus-one":
      return { kind: 'gen3-9', ev: 252, iv: 31, nature: 1.1, boost: 1 };
    case "252-ev-neutral-plus-two":
      return { kind: 'gen3-9', ev: 252, iv: 31, nature: 1, boost: 2 };
    case "252-ev-plus-speed-plus-two":
      return { kind: 'gen3-9', ev: 252, iv: 31, nature: 1.1, boost: 2 };
    default:
      return null;
  }
}

export function calculateSpeedGen1(
  baseSpeed: number,
  level: number,
  statExp: number = 65535,
  dv: number = 15,
) {
  const statExpContribution = Math.floor(Math.sqrt(statExp) / 4);
  return 5 + Math.floor(((2 * baseSpeed + dv + statExpContribution) * level) / 100);
}

export function calculateSpeedGen3(
  baseSpeed: number,
  iv: number,
  ev: number,
  level: number,
  nature: SpeedNature,
  boost: SpeedBoost = 0
): number {
  const beforeNature = Math.floor(
    ((2 * baseSpeed + iv + Math.floor(ev / 4)) * level) / 100
  ) + 5;

  const speed = Math.floor(beforeNature * nature);
  return applySpeedBoost(speed, boost);
}

export function calculateSpeedChampions(
  baseSpeed: number,
  sp: number,
  nature: SpeedNature,
  boost: SpeedBoost = 0
): number {
  // Assumes level 50 and 31 IVs
  const speed = Math.floor((baseSpeed + sp + 20) * nature);
  return applySpeedBoost(speed, boost);
}
