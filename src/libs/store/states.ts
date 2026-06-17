import { create } from 'zustand';
import type { EntityType, Machine, SimulationFrame } from '@/libs/types';


/**
 * @claude do
 * create a store with zustand which implement the state below
 * @reply: Done — created useSimulationStore with full State shape plus setters
 *   for each field (lines 20-38). State is initialised with empty arrays,
 *   frameIndex 0, and no selected machine.
 * @status: done
 */

/**
 * @claude do
 * there is the selectedMachineId. But I need to let the selection not only select machine but also other type.
 * the selection should be like the type Selection below
 * update the store, and also the related usage if the useSimulationStore
 * @reply: Replaced `selectedMachineId` with `selection: Selection | undefined`
 *   and `setSelectedMachineId` with `setSelection`. Selection is exported so
 *   callers can reuse the type. Migrated callsites:
 *   - FactoryScene: onSelect now wraps the machine id into { type: 'machine', id };
 *     selected match is via selection?.type === 'machine' && selection.id === …
 *   - Details/Details.tsx: only resolves a machine when selection.type === 'machine';
 *     other types fall through to the empty state (ready for RouteDetails etc).
 *   - Scenario.tsx: highlight + onClick on machines use the new shape.
 * @status: done
 */

export type Selection = {
  type: EntityType;
  id: string;
};

type State = {
  machines: Machine[];
  frames: SimulationFrame[];
  frameIndex: number;
  selection: Selection | undefined;
};

type Actions = {
  setMachines: (machines: Machine[]) => void;
  setFrames: (frames: SimulationFrame[]) => void;
  setFrameIndex: (index: number) => void;
  setSelection: (selection: Selection | undefined) => void;
};

export const useSimulationStore = create<State & Actions>((set) => ({
  machines: [],
  frames: [],
  frameIndex: 0,
  selection: undefined,

  setMachines: (machines) => set({ machines }),
  setFrames: (frames) => set({ frames }),
  setFrameIndex: (frameIndex) => set({ frameIndex }),
  setSelection: (selection) => set({ selection }),
}));
