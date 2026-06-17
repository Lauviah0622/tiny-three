import type { Machine, RouteSegment, SimulationFrame } from './types'

export const MACHINE_A: Machine = {
  id: 'machine-a',
  name: 'CNC Machine A',
  position: [-4, 0.5, 0],
  size: [1.5, 1, 1.5],
}

export const MACHINE_B: Machine = {
  id: 'machine-b',
  name: 'Assembly Station B',
  position: [0, 0.5, 0],
  size: [1.8, 1, 1.8],
}

export const MACHINE_C: Machine = {
  id: 'machine-c',
  name: 'Inspection Station C',
  position: [4, 0.5, 0],
  size: [1.5, 1, 1.5],
}

export const MOCK_MACHINES = [MACHINE_A, MACHINE_B, MACHINE_C];

export const ROUTE_A_B: RouteSegment = {
  id: 'route-a-b',
  from: [-4, 0.1, 0],
  to: [0, 0.1, 0],
  trafficLevel: 0,
};

export const ROUTE_B_C: RouteSegment = {
  id: 'route-b-c',
  from: [0, 0.1, 0],
  to: [4, 0.1, 0],
  trafficLevel: 1,
}

export async function fetchFactoryLayout(): Promise<Machine[]> {
  return [MACHINE_A, MACHINE_B, MACHINE_C]
}

export async function fetchSimulationFrames(): Promise<SimulationFrame[]> {
  return Array.from({ length: 24 }, (_, index) => {
    const t = index / 23

    return {
      timestamp: index,
      machines: [
        {
          machineId: 'machine-a',
          status: t > 0.65 ? 'warning' : 'normal',
          utilization: 0.4 + t * 0.5,
          temperature: 50 + t * 35,
        },
        {
          machineId: 'machine-b',
          status: t > 0.8 ? 'error' : 'normal',
          utilization: 0.7,
          temperature: 60 + Math.sin(t * Math.PI) * 20,
        },
        {
          machineId: 'machine-c',
          status: 'idle',
          utilization: 0.25,
          temperature: 42,
        },
      ],
      routes: [
        {
          id: 'route-a-b',
          from: [-4, 0.1, 0],
          to: [0, 0.1, 0],
          trafficLevel: t,
        },
        {
          id: 'route-b-c',
          from: [0, 0.1, 0],
          to: [4, 0.1, 0],
          trafficLevel: 1 - t,
        },
      ],
      heatZones: [
        {
          id: 'heat-a',
          position: [-4, 0.03, 0],
          radius: 1.2 + t,
          intensity: t,
        },
      ],
      bottleneckMachineIds: t > 0.75 ? ['machine-b'] : [],
    }
  })
}

/**
 * @claude do
 * Give me one of the frame of the mock data and export it
 * @reply: Done — exported SAMPLE_FRAME (the t=0 frame) below.
 * @status: done
 */
export const SAMPLE_FRAME: SimulationFrame = {
  timestamp: 0,
  machines: [
    {
      machineId: MACHINE_A.id,
      status: 'normal',
      utilization: 0.4,
      temperature: 50,
    },
    {
      machineId: MACHINE_B.id,
      status: 'normal',
      utilization: 0.7,
      temperature: 60,
    },
    {
      machineId: MACHINE_C.id,
      status: 'idle',
      utilization: 0.25,
      temperature: 42,
    },
  ],
  routes: [ROUTE_A_B, ROUTE_B_C],
  heatZones: [
    { id: 'heat-a', position: [-4, 0.03, 0], radius: 1.2, intensity: 0 },
  ],
  bottleneckMachineIds: [],
} as const;



/**
 * @claude do
 * Mock the three Machine and Route data from the ./types:Machine
 * - separate the three machine into each value
 * - also refactor the SAMPLE_FRAME to make id from mock machine data to keep SSOT principle
 * @reply: Done — extracted MACHINE_A/B/C and ROUTE_A_B/B_C as top-level consts (lines 3-37), rewired fetchFactoryLayout to return them, and SAMPLE_FRAME now references MACHINE_X.id and the route consts directly.
 * @status: done
 */