import { useCallback, useEffect, useMemo, useState } from "react";
import { BackgroundLayer } from "./components/kiosk/BackgroundLayer";
import { MarqueeBar } from "./components/kiosk/MarqueeBar";
import { MobileAdminView } from "./components/kiosk/MobileAdminView";
import { PhaseController } from "./components/kiosk/PhaseController";
import { TopBar } from "./components/kiosk/TopBar";
import { AnnouncementPage } from "./components/pages/AnnouncementPage";
import { GalleryPage } from "./components/pages/GalleryPage";
import { JumatPage } from "./components/pages/JumatPage";
import { PrayerPage } from "./components/pages/PrayerPage";
import { SecurityModal } from "./components/settings/SecurityModal";
import { SettingsModal } from "./components/settings/SettingsModal";
import { useJwsConfig } from "./hooks/useJwsConfig";
import { getTodayDateKey, usePrayerSchedule } from "./hooks/usePrayerSchedule";
import { applyScheduleOffset, getPhaseDurationSec } from "./utils/prayer";
import { sanitizeUrl } from "./utils/sanitize";

export default function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [titleUnlocked, setTitleUnlocked] = useState(false);

  const { config, saveConfig, resetConfig } = useJwsConfig(
    isSettingsOpen || isSecurityOpen
  );
  const [draft, setDraft] = useState(config);
  const activeConfig = isSettingsOpen ? draft : config;

  const [clockMeta, setClockMeta] = useState(() => ({
    dateKey: getTodayDateKey(new Date()),
    currentPrayerKey: "ashar",
    isPhaseActive: false,
  }));

  const rawPrayerTimes = usePrayerSchedule(activeConfig.cityId, clockMeta.dateKey);
  const prayerTimes = useMemo(
    () => applyScheduleOffset(rawPrayerTimes, activeConfig.scheduleOffsetMin),
    [rawPrayerTimes, activeConfig.scheduleOffsetMin]
  );

  const [activePage, setActivePage] = useState(1);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [manualTest, setManualTest] = useState(null);
  const [dismissedPhaseKey, setDismissedPhaseKey] = useState("");

  const enabledPages = useMemo(() => {
    const list = [1, 2, 3, 4].filter((p) => Boolean(activeConfig.pagesActive?.[p]));
    return list.length > 0 ? list : [1];
  }, [activeConfig.pagesActive]);

  const galleryItems = useMemo(() => {
    const list = Array.isArray(activeConfig.galleryPhotos) ? activeConfig.galleryPhotos : [];
    return list
      .filter((item) => item?.checked)
      .map((item) => ({
        url: sanitizeUrl(item.url, ""),
        caption: typeof item.caption === "string" ? item.caption.trim() : "",
      }))
      .filter((item) => Boolean(item.url));
  }, [activeConfig.galleryPhotos]);

  useEffect(() => {
    if (!enabledPages.includes(activePage)) {
      setActivePage(enabledPages[0]);
    }
  }, [enabledPages, activePage]);

  useEffect(() => {
    if (clockMeta.isPhaseActive || enabledPages.length <= 1) return;
    const durSec = Math.max(3, Number(activeConfig.pageDurations?.[activePage]) || 10);
    const id = setTimeout(() => {
      const idx = enabledPages.indexOf(activePage);
      setActivePage(enabledPages[(idx + 1) % enabledPages.length]);
    }, durSec * 1000);
    return () => clearTimeout(id);
  }, [activePage, enabledPages, activeConfig.pageDurations, clockMeta.isPhaseActive]);

  useEffect(() => {
    setGalleryIndex(0);
    if (activePage !== 4 || galleryItems.length <= 1) return;
    const intervalSec = Math.max(2, Number(activeConfig.galleryInterval) || 5);
    const id = setInterval(() => {
      setGalleryIndex((prev) => (prev + 1) % galleryItems.length);
    }, intervalSec * 1000);
    return () => clearInterval(id);
  }, [activePage, galleryItems.length, activeConfig.galleryInterval]);

  const openSettingsModal = useCallback(() => {
    setDraft(config);
    setTitleUnlocked(false);
    setIsSettingsOpen(true);
  }, [config]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (isSecurityOpen) {
        if (e.key === "Escape") setIsSecurityOpen(false);
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") {
        if (e.key === "Escape" && isSettingsOpen) setIsSettingsOpen(false);
        return;
      }
      if (e.key.toLowerCase() === "s" && !isSettingsOpen) openSettingsModal();
      else if (e.key === "Escape" && isSettingsOpen) setIsSettingsOpen(false);
      else if (!isSettingsOpen && ["1", "2", "3", "4"].includes(e.key)) {
        const target = Number(e.key);
        setActivePage(enabledPages.includes(target) ? target : enabledPages[0]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSettingsOpen, isSecurityOpen, enabledPages, openSettingsModal]);

  const handleSave = () => {
    const titleChanged = draft.titleText.trim() !== config.titleText.trim();
    if (titleChanged && !titleUnlocked) {
      setIsSecurityOpen(true);
      return;
    }
    saveConfig(draft, true);
    setIsSettingsOpen(false);
  };

  const handleSecurityConfirm = () => {
    setTitleUnlocked(true);
    setIsSecurityOpen(false);
    saveConfig(draft, true);
    setIsSettingsOpen(false);
  };

  const handleSecurityCancel = () => {
    setDraft((prev) => ({ ...prev, titleText: config.titleText }));
    setIsSecurityOpen(false);
  };

  useEffect(() => {
    document.title = `JWS Kiosk - ${activeConfig.titleText}`;
  }, [activeConfig.titleText]);

  const handleTriggerTest = (type) => {
    const durSec = getPhaseDurationSec(type, draft.phaseDurationsMin);
    saveConfig(draft, false);
    setIsSettingsOpen(false);
    setManualTest({ type, endAtMs: Date.now() + durSec * 1000 });
  };

  const handleSyncClockMeta = useCallback((nextMeta) => {
    setClockMeta((prev) =>
      prev.dateKey === nextMeta.dateKey &&
      prev.currentPrayerKey === nextMeta.currentPrayerKey &&
      prev.isPhaseActive === nextMeta.isPhaseActive
        ? prev
        : nextMeta
    );
  }, []);

  const handleClearManualTest = useCallback(() => {
    setManualTest(null);
    setActivePage(1);
  }, []);

  return (
    <div className="relative flex h-dvh w-screen flex-col gap-2 overflow-hidden px-8 py-4">
      <BackgroundLayer
        config={activeConfig}
        activePage={activePage}
        currentPrayerKey={clockMeta.currentPrayerKey}
        galleryItems={galleryItems}
        galleryIndex={galleryIndex}
      />

      {/* Mobile-only Admin Entry (< 768px) */}
      <MobileAdminView config={activeConfig} onOpenSettings={openSettingsModal} />

      {/* TV / Desktop Kiosk Display (>= 768px) */}
      <div className="hidden md:flex md:flex-1 md:flex-col md:gap-2 md:overflow-hidden">
        <TopBar
          config={activeConfig}
          prayerTimes={prayerTimes}
          onOpenSettings={openSettingsModal}
        />

        <main className="relative flex-1 overflow-hidden">
          {activePage === 1 && (
            <PrayerPage
              config={activeConfig}
              clock={null}
              prayerTimes={prayerTimes}
              currentPrayerKey={clockMeta.currentPrayerKey}
            />
          )}
          {activePage === 2 && <JumatPage jumat={activeConfig.jumat} />}
          {activePage === 3 && <AnnouncementPage announcement={activeConfig.announcement} />}
          {activePage === 4 && (
            <GalleryPage galleryItems={galleryItems} galleryIndex={galleryIndex} />
          )}
        </main>

        <MarqueeBar
          config={activeConfig}
          isPaused={Boolean(clockMeta.isPhaseActive || isSettingsOpen)}
        />

        <PhaseController
          config={activeConfig}
          prayerTimes={prayerTimes}
          manualTest={manualTest}
          dismissedPhaseKey={dismissedPhaseKey}
          onClearManualTest={handleClearManualTest}
          onDismissPhase={setDismissedPhaseKey}
          onSyncClockMeta={handleSyncClockMeta}
        />
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        draft={draft}
        onPatchDraft={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSave}
        onReset={() => {
          const fresh = resetConfig();
          setDraft(fresh);
          setManualTest(null);
          setActivePage(1);
          setIsSettingsOpen(false);
        }}
        onTriggerTest={handleTriggerTest}
      />

      <SecurityModal
        isOpen={isSecurityOpen}
        onConfirm={handleSecurityConfirm}
        onCancel={handleSecurityCancel}
      />
    </div>
  );
}
