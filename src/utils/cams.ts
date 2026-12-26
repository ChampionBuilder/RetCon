import type { GearBonus } from "@/types/gear";

const greenMaxHp = [100, 300, 600, 1200, 2000];
const blueMaxEnergy = [5, 15, 30, 50, 75];
const blueEnergyPerSecond = [1, 3, 6, 10, 15];

export const camsIconOptions = [
  {
    iconName: "CAMS_Generic",
    label: "Any",
    tooltip: "Choose any CAMS",
    bonusesByLevel: [],
  },
  {
    iconName: "CAMS_Green",
    label: "Green CAMS",
    tooltip: `Increases your maximum Health Points by ${greenMaxHp.join("/")} HP`,
    bonusesByLevel: greenMaxHp.map((value) => [{ type: "Max_HP", value }]),
  },
  {
    iconName: "CAMS_blue",
    label: "Blue CAMS",
    tooltip:
      `Increases your maximum Energy by ${blueMaxEnergy.join("/")} Energy points.\n` +
      `Increases your Energy regeneration by ${blueEnergyPerSecond.join("/")} Energy per second`,
    bonusesByLevel: blueMaxEnergy.map((value, index) => [
      { type: "Max_Energy", value },
      { type: "Energy_Regen", value: `1s${blueEnergyPerSecond[index]}` },
    ]),
  },
];

export function getCamsBonusSource(
  iconName: string,
  level: number,
): { name: string; bonuses: GearBonus[] } | null {
  const option = camsIconOptions.find((entry) => entry.iconName === iconName);
  const bonuses = option?.bonusesByLevel[level - 1];
  return option && bonuses ? { name: option.label, bonuses } : null;
}
