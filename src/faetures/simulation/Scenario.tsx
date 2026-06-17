import { useSimulationStore } from '@/libs/store/states';
import type { Machine, RouteSegment } from '@/libs/types';
import styles from './Scenario.module.css';
import clsx from 'clsx';

/**
 * @claude do
 * The List of the exist entity in Factory.
 * - refer to src/libs/types.ts entity includes: Machine, Route(RouteSegment)
 * - just display the name, if no id, give the name with id like `${type}-${id}`
 * - group it with the different type
 * - each type is collapsable
 * - it would be used in src/faetures/simulation/Viewer.client.tsx. check it for more context or anything you need
 * @reply: Two groups (Machines / Routes) rendered with native <details>/<summary>
 *   so collapse is free. Machines pull from store.machines; routes pull from the
 *   current frame (frames[frameIndex].routes) since routes are frame-level data.
 *   Labels: machine = name ?? `machine-${id}`; route = id (mock ids are already
 *   prefixed `route-…`, so the fallback is just the id itself). Count badge per
 *   group and an italic "No …" placeholder when a group is empty. Styles in
 *   Scenario.module.css; component sits inside the existing .panelBody padding.
 * @status: done
 */

function machineLabel(m: Machine) {
  return m.name || `machine-${m.id}`;
}

function routeLabel(r: RouteSegment) {
  return r.id;
}

export function Scenario() {
  const { machines, frames, frameIndex, setSelection, selection } =
    useSimulationStore();
  const routes = frames[frameIndex]?.routes ?? [];
  const selectedMachineId =
    selection?.type === 'machine' ? selection.id : undefined;

  return (
    <div className={styles.root}>
      <details className={styles.group} open>
        <summary className={styles.summary}>
          <span className={styles.caret} aria-hidden>
            ▾
          </span>
          <span className={styles.groupName}>Machines</span>
          <span className={styles.count}>{machines.length}</span>
        </summary>
        <ul className={styles.list}>
          {machines.length === 0 ? (
            <li className={styles.empty}>No machines</li>
          ) : (
            machines.map((m) => (
              <li
                key={m.id}
                className={clsx(
                  styles.item,
                  selectedMachineId === m.id && styles.selected,
                )}
                onClick={() => {
                  setSelection({ type: 'machine', id: m.id });
                }}
              >
                {machineLabel(m)}
              </li>
            ))
          )}
        </ul>
      </details>

      <details className={styles.group} open>
        <summary className={styles.summary}>
          <span className={styles.caret} aria-hidden>
            ▾
          </span>
          <span className={styles.groupName}>Routes</span>
          <span className={styles.count}>{routes.length}</span>
        </summary>
        <ul className={styles.list}>
          {routes.length === 0 ? (
            <li className={styles.empty}>No routes</li>
          ) : (
            routes.map((r) => (
              <li key={r.id} className={styles.item}>
                {routeLabel(r)}
              </li>
            ))
          )}
        </ul>
      </details>
    </div>
  );
}
