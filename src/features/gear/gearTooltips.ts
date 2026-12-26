import type { GearBonus, GearItem } from "@/types/gear";
import {
  cleanMultilineTooltipText,
  replaceTooltipBulletMarkersWithLineBreaks,
} from "@/shared/utils/tooltipText";
import { formatBonusSegment, getGearTooltipDisplay } from "./gearBonusFormatting";
import { getDisplayedSetBonusTiers } from "./gearSetBonuses";

function cleanGearTooltipText(value: string | null | undefined) {
  return (
    replaceTooltipBulletMarkersWithLineBreaks(cleanMultilineTooltipText(value))
      ?.trim() ?? null
  );
}

function formatGearBonuses(bonuses: GearBonus[]) {
  const segments = bonuses.flatMap((bonus) => formatBonusSegment(bonus) ?? []);
  return [...new Set(segments)];
}

function getTextLines(values: string[] | null | undefined) {
  return (values ?? [])
    .map((value) => cleanGearTooltipText(value))
    .filter((value): value is string => Boolean(value));
}

export function getGearTooltipText(gear: GearItem | null | undefined) {
  if (!gear) {
    return null;
  }

  const { showBonuses, showDescription } = getGearTooltipDisplay(gear.display_override);
  const tiers = new Map<number, { bonuses: GearBonus[]; text: string[] }>();
  for (const tier of getDisplayedSetBonusTiers(gear)) {
    const group = tiers.get(tier.pieces) ?? { bonuses: [], text: [] };
    if (showBonuses) {
      group.bonuses.push(...tier.bonuses);
    }
    if (showDescription) {
      group.text.push(...getTextLines(tier.text));
    }
    tiers.set(tier.pieces, group);
  }

  const setLines: string[] = [];
  for (const [pieces, group] of tiers) {
    const lines = [formatGearBonuses(group.bonuses).join(" / "), ...new Set(group.text)];
    for (const line of lines) {
      if (line) {
        setLines.push(`${pieces} pieces: ${line}`);
      }
    }
  }
  if (showDescription && gear.set_tooltip) {
    setLines.push(...getTextLines([gear.set_tooltip]));
  }

  const pieceLines = [
    ...(showBonuses ? formatGearBonuses(gear.bonuses) : []),
    ...(showDescription ? getTextLines(gear.bonus_text) : []),
    showDescription && cleanGearTooltipText(gear.gear_tooltip),
    ...(showDescription ? getTextLines(gear.set_piece_bonus_text) : []),
  ].filter(Boolean);

  return [
    ...(setLines.length ? ["Set Bonus:", ...setLines] : []),
    ...(pieceLines.length ? ["Piece Bonus:", ...pieceLines] : []),
    gear.source.length > 0 ? `Source: ${gear.source.join(", ")}` : null,
  ].filter(Boolean).join("\n");
}
