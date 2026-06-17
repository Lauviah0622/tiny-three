// lib/simulation/types.ts

export type MachineStatus = 'normal' | 'warning' | 'error' | 'idle'

export type Vec3 = [number, number, number]

export type Machine = {
  id: string
  name: string
  position: Vec3
  size: Vec3
}

export type EntityType = 'machine' | 'route'

export type MachineFrame = {
  machineId: string
  status: MachineStatus
  utilization: number // 0 ~ 1
  temperature: number
}

export type RouteSegment = {
  id: string
  from: Vec3
  to: Vec3
  trafficLevel: number // 0 ~ 1
}

export type HeatZone = {
  id: string
  position: Vec3
  radius: number
  intensity: number // 0 ~ 1
}

export type SimulationFrame = {
  timestamp: number;
  machines: MachineFrame[];
  routes: RouteSegment[];
  heatZones: HeatZone[];
  bottleneckMachineIds: string[];
};
