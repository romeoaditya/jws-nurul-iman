import { useEffect, useMemo } from "react";
import { useClock } from "../../hooks/useClock";
import { getTodayDateKey } from "../../hooks/usePrayerSchedule";
import {
  buildPhasePayload,
  evaluatePrayerAndJumatPhases,
  getNextPrayerInfo,
} from "../../utils/prayer";
import { PhaseOverlay } from "./PhaseOverlay";

export function PhaseController({
  config,
  prayerTimes,
  manualTest,
  dismissedPhaseKey,
  onClearManualTest,
  onDismissPhase,
  onSyncClockMeta,
}) {
  const clock = useClock();

  const visiblePhaseData = useMemo(() => {
    let data = null;
    if (manualTest) {
      const remSec = Math.ceil((manualTest.endAtMs - Date.now()) / 1000);
      if (remSec > 0) {
        data = buildPhasePayload(
          manualTest.type,
          remSec,
          config.phaseDurationsMin,
          true
        );
      }
    } else {
      data = evaluatePrayerAndJumatPhases(
        clock.now,
        clock.nowSec,
        prayerTimes,
        config.phaseDurationsMin
      );
    }

    if (!data) return null;
    return data.isManual || data.key !== dismissedPhaseKey ? data : null;
  }, [
    manualTest,
    clock.now,
    clock.nowSec,
    prayerTimes,
    config.phaseDurationsMin,
    dismissedPhaseKey,
  ]);

  useEffect(() => {
    if (manualTest && manualTest.endAtMs <= Date.now()) {
      onClearManualTest();
    }
  }, [clock.nowSec, manualTest, onClearManualTest]);

  const dateKey = getTodayDateKey(clock.now);
  const currentPrayerKey = getNextPrayerInfo(clock.nowSec, prayerTimes).currentKey;
  const isPhaseActive = Boolean(visiblePhaseData);

  useEffect(() => {
    onSyncClockMeta({ dateKey, currentPrayerKey, isPhaseActive });
  }, [dateKey, currentPrayerKey, isPhaseActive, onSyncClockMeta]);

  return (
    <PhaseOverlay
      phaseData={visiblePhaseData}
      phaseSizesRem={config.phaseSizesRem}
      onStopTest={onClearManualTest}
      onDismiss={() => {
        if (visiblePhaseData?.key) onDismissPhase(visiblePhaseData.key);
      }}
    />
  );
}
