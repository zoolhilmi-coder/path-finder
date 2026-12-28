import { useCallback, useEffect, useRef, useState } from 'react';
import { normalizeBearing } from '../lib/dijkstra';

export type CompassPermissionState = 'prompt' | 'granted' | 'denied' | 'unsupported';

interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationStaticiOS {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export interface UseCompassReturn {
  heading: number;
  rawSensorHeading: number | null;
  isLiveSensorActive: boolean;
  isSimulated: boolean;
  isCalibrated: boolean;
  permissionState: CompassPermissionState;
  needsIosPermissionButton: boolean;
  requestCompassPermission: () => Promise<void>;
  calibrateToBearing: (knownFacingBearing: number) => void;
  resetCalibration: () => void;
  setSimulatedHeading: (deg: number) => void;
  toggleSimulationMode: (simulate: boolean) => void;
}

export function useCompass(initialHeading = 15): UseCompassReturn {
  const [liveHeading, setLiveHeading] = useState<number | null>(null);
  const [calibrationOffset, setCalibrationOffset] = useState<number>(0);
  const [isCalibrated, setIsCalibrated] = useState<boolean>(false);
  const [simulatedHeading, setSimulatedHeadingState] = useState<number>(
    normalizeBearing(initialHeading)
  );
  const [isSimulated, setIsSimulated] = useState<boolean>(true);
  const [permissionState, setPermissionState] = useState<CompassPermissionState>(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return 'unsupported';
    }
    const ctor = window.DeviceOrientationEvent as unknown as DeviceOrientationStaticiOS;
    if (typeof ctor.requestPermission === 'function') {
      return 'prompt';
    }
    return 'granted';
  });

  const smoothedRef = useRef<number | null>(null);

  const handleOrientation = useCallback((event: Event) => {
    const e = event as DeviceOrientationEventiOS;
    let rawHeading: number | null = null;

    if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
      rawHeading = e.webkitCompassHeading;
    } else if (typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
      rawHeading = (360 - e.alpha) % 360;
    }

    if (rawHeading === null) return;

    const normalized = normalizeBearing(rawHeading);
    if (smoothedRef.current === null) {
      smoothedRef.current = normalized;
    } else {
      // Smooth circular interpolation to reduce hand jitter
      let diff = normalized - smoothedRef.current;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      smoothedRef.current = normalizeBearing(smoothedRef.current + diff * 0.28);
    }

    setLiveHeading(smoothedRef.current);
    setIsSimulated(false);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || permissionState !== 'granted') return;

    const hasAbsolute = 'ondeviceorientationabsolute' in window;
    const eventName = hasAbsolute ? 'deviceorientationabsolute' : 'deviceorientation';
    window.addEventListener(eventName, handleOrientation, true);

    return () => {
      window.removeEventListener(eventName, handleOrientation, true);
    };
  }, [permissionState, handleOrientation]);

  const requestCompassPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setPermissionState('unsupported');
      return;
    }

    const ctor = window.DeviceOrientationEvent as unknown as DeviceOrientationStaticiOS;
    if (typeof ctor.requestPermission === 'function') {
      try {
        const result = await ctor.requestPermission();
        if (result === 'granted') {
          setPermissionState('granted');
          setIsSimulated(false);
        } else {
          setPermissionState('denied');
        }
      } catch {
        setPermissionState('denied');
      }
    } else {
      setPermissionState('granted');
      setIsSimulated(false);
    }
  }, []);

  /**
   * Locks the device gyroscope/compass reference so the phone's current physical orientation
   * equals the known bearing of the QR poster the user is facing.
   */
  const calibrateToBearing = useCallback((knownFacingBearing: number) => {
    const target = normalizeBearing(knownFacingBearing);
    if (smoothedRef.current !== null) {
      const offset = normalizeBearing(target - smoothedRef.current);
      setCalibrationOffset(offset);
      setIsSimulated(false);
    } else {
      setCalibrationOffset(0);
      setSimulatedHeadingState(target);
    }
    setIsCalibrated(true);
  }, []);

  const resetCalibration = useCallback(() => {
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
    'DeviceOrientationEvent' in window &&
    typeof (window.DeviceOrientationEvent as unknown as DeviceOrientationStaticiOS)
      .requestPermission === 'function' &&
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
    permissionState,
    needsIosPermissionButton,
    requestCompassPermission,
    calibrateToBearing,
    resetCalibration,
    setSimulatedHeading,
    toggleSimulationMode,
  };
}
