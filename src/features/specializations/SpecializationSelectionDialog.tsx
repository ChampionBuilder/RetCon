import { AnchoredSelectionDialog, type DialogAnchor } from "@/shared/ui";
import type { SpecializationTree } from "@/types/character";
import {
  canDecrementSpecialization,
  canIncrementSpecialization,
  getSpecializationTreePoints,
  getSpecializationTreeIcon,
  specializationPointMax,
  type SpecializationSlotIndex,
  type SpecializationTreePoints,
} from "./specializations";
import { SpriteIcon } from "@/shared/ui/SpriteIcon";
import { getStatIconName } from "@/shared/utils/icons";

type SpecializationSelectionDialogProps = {
  anchor: DialogAnchor;
  points: SpecializationTreePoints;
  selectedIds: number[];
  slotIndex: SpecializationSlotIndex;
  tree: SpecializationTree | null;
  trees: SpecializationTree[];
  canChangeTree: boolean;
  onChangeSpecializationPoints: (
    slotIndex: SpecializationSlotIndex,
    specializationIndex: number,
    delta: 1 | -1,
  ) => void;
  onClearSlot: (slotIndex: SpecializationSlotIndex) => void;
  onClose: () => void;
  onSelectTree: (slotIndex: number, treeId: number) => void;
};

export function SpecializationSelectionDialog({
  anchor,
  points,
  selectedIds,
  slotIndex,
  tree,
  trees,
  canChangeTree,
  onChangeSpecializationPoints,
  onClearSlot,
  onClose,
  onSelectTree,
}: SpecializationSelectionDialogProps) {
  const isStatTree = slotIndex === 0;
  const choices = trees.filter(({ id }) =>
    isStatTree ? id > 0 && id < 9 : id >= 9,
  );
  const totalPoints = getSpecializationTreePoints(points);

  return (
    <AnchoredSelectionDialog
      anchor={anchor}
      ariaLabel="Select specialization"
      className="specialization-selection-dialog"
      closeAriaLabel="Close specialization selection"
      menuChildren={
        <>
          <button
            className="tab-button"
            type="button"
            onClick={() => onClearSlot(slotIndex)}
          >
            Clear
          </button>
          <div className="specialization-dialog__title">
            <strong>{tree ? `${tree.name} Tree` : "Specialization"}</strong>
          </div>
        </>
      }
      onClose={onClose}
    >
      <div className="specialization-selection-layout">
        <div className="specialization-tree-picker">
          {!canChangeTree ? (
            <div className="specialization-tree-picker__label">
              <svg
                aria-hidden="true"
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <rect x="3" y="7" width="10" height="8" rx="1.5" />
                <path d="M5 7V4a3 3 0 0 1 6 0v3M8 10v2" />
              </svg>
              Locked by Archetype
            </div>
          ) : isStatTree ? (
            <div className="specialization-tree-picker__label">
              Primary Super Stat
            </div>
          ) : null}
          {choices.map((choice) => {
            const isCurrent = tree?.id === choice.id;
            const isTaken = !isCurrent && selectedIds.includes(choice.id);

            return (
              <button
                aria-pressed={isCurrent}
                className={[
                  "specialization-tree-choice",
                  isCurrent ? "specialization-tree-choice--current" : "",
                  isTaken ? "specialization-tree-choice--taken" : "",
                  choice.name.length > 10
                    ? "specialization-tree-choice--long"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={!canChangeTree}
                key={choice.id}
                title={choice.tip}
                type="button"
                onClick={() => onSelectTree(slotIndex, choice.id)}
              >
                <SpriteIcon
                  name={
                    isStatTree
                      ? getStatIconName(choice.name)
                      : getSpecializationTreeIcon(choice)
                  }
                  size={24}
                />
                <span>{choice.name}</span>
              </button>
            );
          })}
          <div
            aria-label={`Specialization points: ${totalPoints} of ${specializationPointMax}`}
            className={
              isStatTree
                ? "specialization-tree-points specialization-tree-points--stat"
                : "specialization-tree-points"
            }
            title="Specialization point budget"
          >
            <span>Points</span>
            <span className="specialization-tree-points__value">
              {`${totalPoints}/${specializationPointMax}`}
            </span>
          </div>
        </div>

        {tree ? (
          <div className="specialization-dialog-option-list">
            {tree.specializationList.slice(0, -1).map((specialization) => {
              const pointCount = points[specialization.id] ?? 0;
              const canAdd = canIncrementSpecialization(
                tree,
                points,
                specialization.id,
              );
              const canRemove = canDecrementSpecialization(
                points,
                specialization.id,
              );

              return (
                <div
                  className={[
                    "specialization-option specialization-option--editable",
                    pointCount > 0 ? "specialization-option--selected" : "",
                    !canAdd && pointCount === 0
                      ? "specialization-option--locked"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={specialization.id}
                >
                  <div
                    className="specialization-option__tooltip-area"
                    title={specialization.tip}
                  >
                    <SpriteIcon name={specialization.icon} size={24} />
                    <span>{specialization.name}</span>
                  </div>
                  <div
                    className="specialization-point-controls"
                    data-no-instant-tooltip
                  >
                    <button
                      aria-label={`Remove point from ${specialization.name}`}
                      disabled={!canRemove}
                      type="button"
                      onClick={() =>
                        onChangeSpecializationPoints(
                          slotIndex,
                          specialization.id,
                          -1,
                        )
                      }
                    >
                      -
                    </button>
                    <small>{`${pointCount}/${specialization.maxPoints}`}</small>
                    <button
                      aria-label={`Add point to ${specialization.name}`}
                      disabled={!canAdd}
                      type="button"
                      onClick={() =>
                        onChangeSpecializationPoints(
                          slotIndex,
                          specialization.id,
                          1,
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="specialization-dialog-empty">
            {isStatTree ? "Select a primary super stat" : "Select a role tree"}
          </p>
        )}
      </div>
    </AnchoredSelectionDialog>
  );
}
