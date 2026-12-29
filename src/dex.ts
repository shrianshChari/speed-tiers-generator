import { Dex, type GenerationNum, type ID, type ModData, type ModdedDex } from "@pkmn/dex";
import * as champions from '@pkmn/mods/champions';

export type FormatSelection = GenerationNum | 'champions';

export function getDex(format: FormatSelection): ModdedDex {
  if (format === 'champions') {
    return Dex.mod('champions' as ID, champions as ModData);
  }
  return Dex.forGen(format);
}
