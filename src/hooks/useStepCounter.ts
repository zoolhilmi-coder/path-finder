import { useCallback, useEffect, useRef, useState } from 'react';
import { stepsToMeters } from '../lib/dijkstra';

export type MotionPermissionState = 'idle' | 'granted' | 'denied';

export interface StepCounterState {
  steps: number;
  meters: number;
  isTracking: boolean;
  sensorActive: boolean;
  gyroTiltDeg: number;
  permissionState: MotionPermissionState;
  start: (skipPermissionRequest?: boolean) => Promise<void>;
  stop: () => void;
  reset: () => void;
  addManualSteps: (count?: number) => void;
}

const STEP_THRESHOLD = 1.35; // m/s² dynamic acceleration peak for normal walking
const STEP_RESET_THRESHOLD = 0.45; // hysteresis trough before next peak
const MIN_STEP_INTERVAL_MS = 320; // prevents double-counting (~187 spm max)
const MAX_GYRO_SPIN_DEG_PER_SEC = 240; // rejects quick phone twists/shakes

type MotionEventCtorWithPermission = typeof DeviceMotionEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

/**
 * Real-time mobile pedometer using DeviceMotionEvent (accelerometer) with
 * gyroscope (rotationRate) false-positive filtering and iOS 13+ permission support.
 */
export function useStepCounter(onStep?: (nextSteps: number, nextMeters: number) => void): StepCounterState {
  const [steps, setSteps] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const [sensorActive, setSensorActive] = useState(false);
  const [gyroTiltDeg, setGyroTiltDeg] = useState(0);
  const [permissionState, setPermissionState] = useState<MotionPermissionState>('idle');

  const stepsRef = useRef(0);
  const onStepRef = useRef(onStep);
  onStepRef.current = onStep;

  // Signal-processing state refs (kept in refs to avoid re-renders on every 60Hz sensor tick)
  const gravityAvgRef = useRef<number | null>(null);
  const readyForPeakRef = useRef(true);
  const lastStepTsRef = useRef(0);

  const commitSteps = useCallback((nextSteps: number) => {
    const safe = Math.max(0, Math.round(nextSteps));
    stepsRef.current = safe;
    setSteps(safe);
    onStepRef.current?.(safe, stepsToMeters(safe));
  }, []);

  const handleDeviceMotion = useCallback(
    (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      const linAcc = event.acceleration;
      if (!acc && !linAcc) return;

      const ax = acc?.x ?? linAcc?.x ?? null;
      const ay = acc?.y ?? linAcc?.y ?? null;
      const az = acc?.z ?? linAcc?.z ?? null;
      if (ax === null && ay === null && az === null) return;

      setSensorActive(true);

      // Compute dynamic acceleration magnitude (prefer gravity-filtered accelerationIncludingGravity
      // because many Android WebViews return null for linear `event.acceleration`)
      let dynAccel = 0;
      if (acc && acc.x !== null && acc.y !== null && acc.z !== null) {
        const mag = Math.hypot(acc.x, acc.y, acc.z);
        if (gravityAvgRef.current === null) {
          gravityAvgRef.current = mag;
        } else {
          gravityAvgRef.current = gravityAvgRef.current * 0.9 + mag * 0.1;
        }
        dynAccel = mag - gravityAvgRef.current;
      } else if (linAcc) {
        dynAccel = Math.hypot(linAcc.x ?? 0, linAcc.y ?? 0, linAcc.z ?? 0);
      }

      // Check gyroscope rotationRate to filter out rapid phone twisting/shaking
      const rot = event.rotationRate;
      let gyroSpin = 0;
      if (rot && (rot.alpha !== null || rot.beta !== null || rot.gamma !== null)) {
        gyroSpin = Math.hypot(rot.alpha ?? 0, rot.beta ?? 0, rot.gamma ?? 0);
      }

      const now = performance.now();
      if (dynAccel < STEP_RESET_THRESHOLD) {
        readyForPeakRef.current = true;
      } else if (
        readyForPeakRef.current &&
        dynAccel >= STEP_THRESHOLD &&
        gyroSpin < MAX_GYRO_SPIN_DEG_PER_SEC &&
        now - lastStepTsRef.current >= MIN_STEP_INTERVAL_MS
      ) {
        readyForPeakRef.current = false;
        lastStepTsRef.current = now;
        commitSteps(stepsRef.current + 1);
      }
    },
    [commitSteps]
  );

  const handleDeviceOrientation = useCallback((event: DeviceOrientationEvent) => {
    if (typeof event.beta === 'number') {
      setGyroTiltDeg(Math.round(event.beta));
    }
  }, []);

  useEffect(() => {
    if (!isTracking || typeof window === 'undefined') return;

    window.addEventListener('devicemotion', handleDeviceMotion, true);
    window.addEventListener('deviceorientation', handleDeviceOrientation, true);
    return () => {
      window.removeEventListener('devicemotion', handleDeviceMotion, true);
      window.removeEventListener('deviceorientation', handleDeviceOrientation, true);
    };
  }, [isTracking, handleDeviceMotion, handleDeviceOrientation]);

  const start = useCallback(async (skipPermissionRequest = false) => {
    if (typeof window === 'undefined') return;

    const DME = window.DeviceMotionEvent as MotionEventCtorWithPermission | undefined;
    if (!skipPermissionRequest && DME && typeof DME.requestPermission === 'function') {
      try {
        const result = await DME.requestPermission();
        if (result === 'granted') {
          setPermissionState('granted');
          setIsTracking(true);
        } else {
          setPermissionState('denied');
          setIsTracking(false);
        }
      } catch {
        setPermissionState('denied');
        setIsTracking(false);
      }
      return;
    }

    setPermissionState('granted');
    setIsTracking(true);
  }, []);

  const stop = useCallback(() => {
    setIsTracking(false);
  }, []);

  const reset = useCallback(() => {
    gravityAvgRef.current = null;
    readyForPeakRef.current = true;
    lastStepTsRef.current = 0;
    commitSteps(0);
  }, [commitSteps]);

  const addManualSteps = useCallback(
    (count = 1) => {
      commitSteps(stepsRef.current + count);
    },
    [commitSteps]
  );

  return {
    steps,
    meters: stepsToMeters(steps),
    isTracking,
    sensorActive,
    gyroTiltDeg,
    permissionState,
    start,
    stop,
    reset,
    addManualSteps,
  };
}
