'use client';

import { useMemo } from 'react';

import { MachineMesh } from './MachineMesh';
import { RouteLine } from './RouteLine';
import { HeatZones } from './HeatZones';
import { useSimulationStore } from "@/libs/store/states";

/**
 * @claude do
 * RouteLine should be selectable too
 * - add the selected style in RouteLines, like the emissive
 * - add the select handler with setSelection
 * - the props and interface can refer to the MachineMesh
 * - also refactor the RouteLines in to RouteLine. map the Routes in FactoryScene component
 * @reply: RouteLines.tsx renamed/refactored to RouteLine.tsx — now takes a
 *   single route + selected + onSelect (mirrors MachineMesh's interface).
 *   Selected state renders a wider, semi-transparent halo Line in the route's
 *   own colour (analogue of the machine emissive) and brightens the core line
 *   to white. FactoryScene now maps over routes itself and wires onSelect to
 *   setSelection({ type: 'route', id }). Click handler uses stopPropagation so
 *   line clicks don't fall through.
 * @status: done
 */

export function FactoryScene() {
  const {
    machines,
    frames,
    frameIndex,
    selection,
    setSelection,
  } = useSimulationStore();

  const currentFrame = frames[frameIndex];

  const frameByMachineId = useMemo(() => {
    return new Map(
      currentFrame?.machines.map((machineFrame) => [
        machineFrame.machineId,
        machineFrame,
      ]),
    );
  }, [currentFrame]);

  if (!currentFrame) return null;

  return (
    <>
      {machines.map((machine) => (
        <MachineMesh
          key={machine.id}
          machine={machine}
          frame={frameByMachineId.get(machine.id)}
          selected={
            selection?.type === 'machine' && selection.id === machine.id
          }
          onSelect={(id) => setSelection({ type: 'machine', id })}
        />
      ))}

      {currentFrame.routes.map((route) => (
        <RouteLine
          key={route.id}
          route={route}
          selected={selection?.type === 'route' && selection.id === route.id}
          onSelect={(id) => setSelection({ type: 'route', id })}
        />
      ))}

      <HeatZones zones={currentFrame.heatZones} />
    </>
  );
}
