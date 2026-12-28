import { useCallback, useEffect, useRef, useState } from 'react';
import { normalizeBearing } from '../lib/dijkstra';

export type CompassPermissionState = 'prompt' | 'granted' | 'denied' | 'unsupported';
export type SensorSource = 'compass+gyro' | 'compass' | 'gyro' | 'simulated';

interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

interface PermissionEventCtor {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export interface UseCompassReturn {
  heading: number;
  rawSensorHeading: number | null;
  isLiveSensorActive: boolean;
  isSimulated: boolean;
  isCalibrated: boolean;
  sensorSource: SensorSource;
  permissionState: CompassPermissionState;
  needsIosPermissionButton: boolean;
  requestCompassPermission: () => Promise<boolean>;
  calibrateToBearing: (knownFacingBearing: number) => void;
  resetCalibration: () => void;
  setSimulatedHeading: (deg: number) => void;
  toggleSimulationMode: (simulate: boolean) => void;
}

function getScreenOrientationAngle(): number {
  if (typeof window === 'undefined') return 0;
  if (window.screen?.orientation && typeof window.screen.orientation.angle === 'number') {
    return window.screen.orientation.angle;
  }
  const legacy = (window as unknown as { orientation?: number }).orientation;
  return typeof legacy === 'number' ? legacy : 0;
}

function shortestAngleDiff(target: number, current: number): number {
  return ((target - current + 540) % 360) - 180;
}

/**
 * Synchronously triggers BOTH iOS 13+ DeviceOrientation and DeviceMotion permission prompts
 * inside the SAME user tap call stack (critical on iOS Safari — awaiting one before calling
 * the other causes the second requestPermission() to fail with NotAllowedError).
 */
export async function requestIosMotionAndOrientationPermissions(): Promise<{
  orientation: CompassPermissionState;
  motion: 'granted' | 'denied' | 'unsupported';
}> {
  if (typeof window === 'undefined') {
    return { orientation: 'unsupported', motion: 'unsupported' };
  }

  const DOE = window.DeviceOrientationEvent as unknown as PermissionEventCtor | undefined;
  const DME = window.DeviceMotionEvent as unknown as PermissionEventCtor | undefined;

  // Fire BOTH permission requests synchronously before any `await`!
  const orientPromise: Promise<CompassPermissionState> =
    !DOE
      ? Promise.resolve('unsupported')
      : typeof DOE.requestPermission === 'function'
      ? DOE.requestPermission()
          .then((res) => (res === 'granted' ? 'granted' : 'denied'))
          .catch(() => 'denied')
      : Promise.resolve('granted');

  const motionPromise: Promise<'granted' | 'denied' | 'unsupported'> =
    !DME
      ? Promise.resolve('unsupported')
      : typeof DME.requestPermission === 'function'
      ? DME.requestPermission()
          .then((res) => (res === 'granted' ? 'granted' : 'denied'))
          .catch(() => 'denied')
      : Promise.resolve('granted');

  const [orientation, motion] = await Promise.all([orientPromise, motionPromise]);
  return { orientation, motion };
}

/**
 * Cross-platform Web Sensor-Fusion Heading Hook (iOS Safari + Android Chrome + Desktop):
 * - Uses iOS `webkitCompassHeading` / Android `deviceorientationabsolute` magnetic compass
 * - Fuses real-time 60Hz built-in 3D Gyroscope (`devicemotion.rotationRate` projected onto
 *   gravity vector) so turning left/right works instantaneously even indoors or when held upright!
 */
export function useCompass(initialHeading = 0): UseCompassReturn {
  const [liveHeading, setLiveHeading] = useState<number | null>(null);
  const [calibrationOffset, setCalibrationOffset] = useState<number>(0);
  const [isCalibrated, setIsCalibrated] = useState<boolean>(false);
  const [sensorSource, setSensorSource] = useState<SensorSource>('simulated');
  const [simulatedHeading, setSimulatedHeadingState] = useState<number>(
    normalizeBearing(initialHeading)
  );
  const [isSimulated, setIsSimulated] = useState<boolean>(true);
  const [permissionState, setPermissionState] = useState<CompassPermissionState>(() => {
    if (typeof window === 'undefined') return 'unsupported';
    const hasOrient = 'DeviceOrientationEvent' in window;
    const hasMotion = 'DeviceMotionEvent' in window;
    if (!hasOrient && !hasMotion) return 'unsupported';
    const DOE = window.DeviceOrientationEvent as unknown as PermissionEventCtor | undefined;
    const DME = window.DeviceMotionEvent as unknown as PermissionEventCtor | undefined;
    if (
      typeof DOE?.requestPermission === 'function' ||
      typeof DME?.requestPermission === 'function'
    ) {
      return 'prompt';
    }
    return 'granted';
  });

  // Sensor fusion refs (kept in refs to avoid 60Hz re-render churn; UI updates smoothly)
  const fusedHeadingRef = useRef<number | null>(null);
  const hasCompassRef = useRef<boolean>(false);
  const hasGyroRef = useRef<boolean>(false);
  const lastMotionTsRef = useRef<number>(0);
  const lastUiCommitTsRef = useRef<number>(0);
  const pendingCalibrationTargetRef = useRef<number | null>(null);
  const isSimulatedRef = useRef<boolean>(isSimulated);
  isSimulatedRef.current = isSimulated;

  const commitFusedHeading = useCallback((nextRaw: number, source: SensorSource) => {
    const normalized = normalizeBearing(nextRaw);
    fusedHeadingRef.current = normalized;

    // If calibration was requested before the first hardware sensor packet arrived (common on iOS),
    // lock the exact offset on the very first reading!
    if (pendingCalibrationTargetRef.current !== null) {
      const target = pendingCalibrationTargetRef.current;
      pendingCalibrationTargetRef.current = null;
      const offset = normalizeBearing(target - normalized);
      setCalibrationOffset(offset);
      setIsCalibrated(true);
      setIsSimulated(false);
    }

    const now = performance.now();
    // Throttle React state updates to ~30fps for buttery-smooth canvas & compass rendering
    if (now - lastUiCommitTsRef.current >= 32) {
      lastUiCommitTsRef.current = now;
      setLiveHeading(normalized);
      setSensorSource(source);
      if (isSimulatedRef.current) {
        setIsSimulated(false);
      }
    }
  }, []);

  const handleOrientation = useCallback(
    (event: Event) => {
      const e = event as DeviceOrientationEventiOS;
      let rawCompass: number | null = null;

      // 1) iOS Safari true magnetic compass heading (must be >= 0; -1 means uncalibrated!)
      if (
        typeof e.webkitCompassHeading === 'number' &&
        !Number.isNaN(e.webkitCompassHeading) &&
        e.webkitCompassHeading >= 0 &&
        e.webkitCompassHeading <= 360
      ) {
        // Ignore obviously invalid magnetometer readings when accuracy < 0
        if (typeof e.webkitCompassAccuracy !== 'number' || e.webkitCompassAccuracy >= 0) {
          rawCompass = normalizeBearing(e.webkitCompassHeading + getScreenOrientationAngle());
        }
      }

      // 2) Standard W3C DeviceOrientation alpha (Android Chrome absolute or iOS relative gyro-fused alpha)
      if (rawCompass === null && typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
        rawCompass = normalizeBearing(360 - e.alpha + getScreenOrientationAngle());
      }

      if (rawCompass === null) return;
      hasCompassRef.current = true;

      if (fusedHeadingRef.current === null) {
        commitFusedHeading(rawCompass, hasGyroRef.current ? 'compass+gyro' : 'compass');
        return;
      }

      // Complementary filter: when live gyro is also running, gently pull toward compass to prevent drift;
      // when compass-only, smooth quickly (0.35) for instant left/right response!
      const diff = shortestAngleDiff(rawCompass, fusedHeadingRef.current);
      const gain = hasGyroRef.current ? 0.14 : 0.35;
      const next = normalizeBearing(fusedHeadingRef.current + diff * gain);
      commitFusedHeading(next, hasGyroRef.current ? 'compass+gyro' : 'compass');
    },
    [commitFusedHeading]
  );

  // Built-in 3D Gyroscope yaw integration via DeviceMotionEvent (works on iOS even indoors / upright!)
  const handleMotion = useCallback(
    (event: DeviceMotionEvent) => {
      const rot = event.rotationRate;
      if (!rot) return;
      const rBeta = typeof rot.beta === 'number' && !Number.isNaN(rot.beta) ? rot.beta : null;
      const rGamma = typeof rot.gamma === 'number' && !Number.isNaN(rot.gamma) ? rot.gamma : null;
      const rAlpha = typeof rot.alpha === 'number' && !Number.isNaN(rot.alpha) ? rot.alpha : null;
      if (rBeta === null && rGamma === null && rAlpha === null) return;

      const now = performance.now();
      if (lastMotionTsRef.current === 0) {
        lastMotionTsRef.current = now;
        if (fusedHeadingRef.current === null) {
          fusedHeadingRef.current = simulatedHeading;
        }
        return;
      }

      const dt = Math.min(0.12, Math.max(0.001, (now - lastMotionTsRef.current) / 1000));
      lastMotionTsRef.current = now;

      // Project 3D gyroscope rotationRate onto the true vertical gravity axis so turning left/right
      // works whether the phone is held flat, angled 45°, or vertical upright!
      // W3C rotationRate axes: beta = around X, gamma = around Y, alpha = around Z.
      const accG = event.accelerationIncludingGravity;
      let yawDegPerSec = -(rAlpha ?? 0);

      if (
        accG &&
        typeof accG.x === 'number' &&
        typeof accG.y === 'number' &&
        typeof accG.z === 'number'
      ) {
        const gMag = Math.hypot(accG.x, accG.y, accG.z);
        if (gMag > 2.5) {
          // On iOS Safari, accelerationIncludingGravity points OPPOSITE to standard Android (+g vs -g)
          // Detecting device platform keeps turning right = positive heading increase on BOTH iOS & Android!
          const isIOS =
            typeof navigator !== 'undefined' &&
            /iPad|iPhone|iPod/.test(navigator.userAgent);
          const sign = isIOS ? 1 : -1;
          const nx = accG.x / gMag;
          const ny = accG.y / gMag;
          const nz = accG.z / gMag;
          yawDegPerSec = sign * ((rBeta ?? 0) * nx + (rGamma ?? 0) * ny + (rAlpha ?? 0) * nz);
        }
      }

      // Tiny deadband (1.2 deg/s) suppresses stationary gyro bias drift while keeping turns instant
      if (Math.abs(yawDegPerSec) < 1.2) {
        yawDegPerSec = 0;
      }

      hasGyroRef.current = true;
      const base = fusedHeadingRef.current ?? simulatedHeading;
      const next = normalizeBearing(base + yawDegPerSec * dt);
      commitFusedHeading(next, hasCompassRef.current ? 'compass+gyro' : 'gyro');
    },
    [commitFusedHeading, simulatedHeading]
  );

  // Attach ALL available orientation & motion listeners once permission is granted
  useEffect(() => {
    if (typeof window === 'undefined' || permissionState !== 'granted') return;

    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    window.addEventListener('deviceorientation', handleOrientation, true);
    window.addEventListener('devicemotion', handleMotion, true);

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
      window.removeEventListener('devicemotion', handleMotion, true);
    };
  }, [permissionState, handleOrientation, handleMotion]);

  const requestCompassPermission = useCallback(async (): Promise<boolean> => {
    const res = await requestIosMotionAndOrientationPermissions();
    const granted = res.orientation === 'granted' || res.motion === 'granted';
    if (granted) {
      setPermissionState('granted');
      setIsSimulated(false);
    } else if (res.orientation === 'denied' && res.motion === 'denied') {
      setPermissionState('denied');
    } else {
      setPermissionState(res.orientation);
    }
    return granted;
  }, []);

  /**
   * Locks the device gyroscope/compass reference so the phone's current physical orientation
   * equals the known bearing of the QR poster the user is facing.
   * Safe even if called immediately after iOS requestPermission() before packet #1 arrives!
   */
  const calibrateToBearing = useCallback((knownFacingBearing: number) => {
    const target = normalizeBearing(knownFacingBearing);
    if (fusedHeadingRef.current !== null) {
      const offset = normalizeBearing(target - fusedHeadingRef.current);
      setCalibrationOffset(offset);
      pendingCalibrationTargetRef.current = null;
      setIsSimulated(false);
    } else {
      // Defer exact offset calculation until the first live sensor event arrives (~16ms on iOS)
      pendingCalibrationTargetRef.current = target;
      setCalibrationOffset(0);
      setSimulatedHeadingState(target);
    }
    setIsCalibrated(true);
  }, []);

  const resetCalibration = useCallback(() => {
    pendingCalibrationTargetRef.current = null;
    setCalibrationOffset(0);
    setIsCalibrated(false);
  }, []);

  const setSimulatedHeading = useCallback((deg: number) => {
    setSimulatedHeadingState(normalizeBearing(deg));
    setIsSimulated(true);
  }, []);

  const toggleSimulationMode = useCallback(
    (simulate: boolean) => {
      if (!simulate && liveHeading !== null) {
        setIsSimulated(false);
      } else {
        setIsSimulated(true);
      }
    },
    [liveHeading]
  );

  const needsIosPermissionButton =
    typeof window !== 'undefined' &&
    (('DeviceOrientationEvent' in window &&
      typeof (window.DeviceOrientationEvent as unknown as PermissionEventCtor).requestPermission ===
        'function') ||
      ('DeviceMotionEvent' in window &&
        typeof (window.DeviceMotionEvent as unknown as PermissionEventCtor).requestPermission ===
          'function')) &&
    permissionState !== 'granted';

  const calibratedLiveHeading =
    liveHeading !== null ? normalizeBearing(liveHeading + calibrationOffset) : null;

  const activeHeading =
    !isSimulated && calibratedLiveHeading !== null ? calibratedLiveHeading : simulatedHeading;

  return {
    heading: activeHeading,
    rawSensorHeading: liveHeading,
    isLiveSensorActive: calibratedLiveHeading !== null && !isSimulated,
    isSimulated: isSimulated || calibratedLiveHeading === null,
    isCalibrated,
    sensorSource: calibratedLiveHeading !== null && !isSimulated ? sensorSource : 'simulated',
    permissionState,
    needsIosPermissionButton,
    requestCompassPermission,
    calibrateToBearing,
    resetCalibration,
    setSimulatedHeading,
    toggleSimulationMode,
  };
}
