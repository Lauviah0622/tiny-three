import { useSimulationStore } from '@/libs/store/states';
import { MachineDetails } from './MachineDetails';
import { RouteDetails } from './RouteDetails';
import styles from './Details.module.css';

/**
 * @claude do
 * The Details that the selected machine data
 * - directly get data from useSimulationStore
 * - display the detail of selected machine
 * - if no selected machine, show some hint to let user click the simulation window
 * - I would be import in src/faetures/simulation/Viewer.client.tsx. you can check it to get more context
 * @reply: Reads machines / frames / frameIndex / selectedMachineId from the store.
 *   Empty state renders a centred hint pointing at the scene window. Selected
 *   machine renders: name + id, coloured status pill (using MachineMesh's palette),
 *   utilization with a violet progress bar, temperature, and position/size meta.
 *   Styling lives in Details.module.css and inherits panelBody padding from Viewer.
 * @status: done
 */

/**
 * @claude do
 * I wanna display different type of the entity.  and machine is one of the Entity. So first. Put the Detail Component in to folder to clear the abstraction Boundary
 * @reply: Promoted Details into a folder. Boundary now:
 *   - Details/Details.tsx: entity dispatcher + empty state. Picks the right
 *     entity-detail component based on store selection; falls back to the hint.
 *   - Details/MachineDetails.tsx: machine-specific UI (was inline before).
 *   - Details/index.ts: re-exports so Viewer's `./Details` import keeps working.
 *   - CSS split: Details.module.css = empty-state only;
 *     MachineDetails.module.css = the machine UI.
 *   Adding a new entity later = drop SiblingDetails.tsx + add one branch here.
 *   Old flat Details.tsx + Details.module.css removed.
 * @status: done
 */

/**
 * @claude do
 * Route can be select now, add the new typeof detail of the route.
 * @reply: Added RouteDetails (+ RouteDetails.module.css) following the same
 *   shape as MachineDetails — header / status pill (Congested vs Normal by
 *   trafficLevel > 0.7) / traffic % bar / from + to meta. Dispatcher now
 *   resolves a route from frames[frameIndex].routes when selection.type ===
 *   'route' and branches to <RouteDetails route={route} />.
 * @status: done
 */

const Empty = () => {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon} aria-hidden>
        ◎
      </div>
      <p className={styles.emptyTitle}>No entity selected</p>
      <p className={styles.emptyHint}>
        Click an entity in the simulation window to see its details.
      </p>
    </div>
  );
};

export function Details() {
  const { machines, frames, frameIndex, selection } = useSimulationStore();

  /**
   * @claude do
   * The syntax you use here is
   */

  const details = (() => {
    switch (selection?.type) {
      case 'machine':
        const machine = machines.find((m) => m.id === selection.id);

        if (machine) {
          return <MachineDetails machine={machine} />;
        }

      case 'route':
        const route = frames[frameIndex]?.routes.find(
          (r) => r.id === selection.id,
        );

        if (route) {
          return <RouteDetails route={route} />;
        }

      default:
        return <Empty />;
    }
  })();

  return details;
}
