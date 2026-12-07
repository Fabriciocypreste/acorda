import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSET_PATHS } from './components/GameAssets';
import { GamePlayScreen } from './components/GamePlayScreen';
import { AboutSimulationModal, SupportModal } from './components/InfoModals';
import { SummaryScreen } from './components/SummaryScreen';
import { TitleScreen } from './components/TitleScreen';
import {
  TOTAL_STAGES,
  advanceStage,
  createInitialSession,
  finishSession,
  getNextStage,
  resetSession,
  startSession,
  type GameSessionState,
} from './game/simulation';
import { soundFx } from './utils/sound';

const SPIN_DURATION_MS = 560;

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [session, setSession] = useState<GameSessionState>(() =>
    createInitialSession(shouldAutostart())
  );
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinKey, setSpinKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [activeModal, setActiveModal] = useState<'none' | 'support' | 'about'>('none');

  const spinTimerRef = useRef<number | null>(null);

  const clearSpinTimer = useCallback(() => {
    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
      spinTimerRef.current = null;
    }
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => clearSpinTimer();
  }, [clearSpinTimer]);

  // Mirror game state machine to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = session.phase === 'summary' ? 'gameover' : session.phase;
  }, [session.phase]);

  const handleStart = useCallback(() => {
    clearSpinTimer();
    setIsSpinning(false);
    soundFx.playTap();
    setSession((prev) => startSession(prev));
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [clearSpinTimer]);

  // Support Enter/Space to start on title screen when no modal is open
  useEffect(() => {
    if (session.phase !== 'title' || activeModal !== 'none') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [session.phase, activeModal, handleStart]);

  const handleAdvance = useCallback(() => {
    if (isSpinning) return;

    // If all 6 stages are complete, go straight to summary
    if (session.completedStages >= TOTAL_STAGES) {
      soundFx.playSummaryChord();
      setSession((prev) => advanceStage(prev));
      return;
    }

    const upcoming = getNextStage(session.completedStages);
    setIsSpinning(true);
    setSpinKey((k) => k + 1);
    soundFx.playReelTick(0);
    soundFx.playReelTick(0.11);
    soundFx.playReelTick(0.22);

    clearSpinTimer();
    spinTimerRef.current = window.setTimeout(() => {
      setSession((prev) => advanceStage(prev));
      setIsSpinning(false);
      if (upcoming) {
        soundFx.playStageResult(upcoming.outcomeType);
      }
      spinTimerRef.current = null;
    }, SPIN_DURATION_MS);
  }, [isSpinning, session.completedStages, clearSpinTimer]);

  const handleFinishEarly = useCallback(() => {
    clearSpinTimer();
    setIsSpinning(false);
    soundFx.playSummaryChord();
    setSession((prev) => finishSession(prev));
  }, [clearSpinTimer]);

  const handleRestart = useCallback(() => {
    clearSpinTimer();
    setIsSpinning(false);
    setSpinKey(0);
    soundFx.playTap();
    setSession(resetSession());
  }, [clearSpinTimer]);

  const handleBackToTitle = useCallback(() => {
    clearSpinTimer();
    setIsSpinning(false);
    setSpinKey(0);
    soundFx.playTap();
    setSession(createInitialSession(false));
  }, [clearSpinTimer]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      return next;
    });
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-x-hidden bg-[#061b48] sm:py-4 sm:px-4">
      {/* Desktop Ambient Vila Velha Backdrop (fills wide viewports cleanly without sterile void) */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={ASSET_PATHS.backdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 brightness-[0.42] saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041438]/65 via-[#072158]/40 to-[#041438]/85" />
      </div>

      {/* Vertical Fullscreen Mobile Game Stage (Edge-to-edge on mobile, crisp gold-framed cabinet on desktop) */}
      <div
        className="relative w-full min-h-[100dvh] sm:min-h-0 sm:h-[min(860px,95dvh)] sm:max-w-[436px] sm:rounded-[28px] sm:gold-frame overflow-y-auto overflow-x-hidden flex flex-col bg-[#082c74]"
        data-testid="game-stage"
      >
        {/* Scenery Layer: Orla de Vila Velha & Convento da Penha */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={ASSET_PATHS.backdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle readability scrim behind lower UI panels */}
          <div
            className={`absolute inset-0 ${
              session.phase === 'title'
                ? 'bg-gradient-to-b from-[#072560]/15 via-transparent to-[#071d4d]/75'
                : 'bg-gradient-to-b from-[#062056]/25 via-[#071e4f]/45 to-[#061840]/88'
            }`}
          />
        </div>

        {/* Active Screen */}
        <div className="relative z-10 flex-1 flex flex-col">
          {session.phase === 'title' && (
            <TitleScreen
              onStart={handleStart}
              onOpenSupport={() => setActiveModal('support')}
              onOpenAbout={() => setActiveModal('about')}
            />
          )}

          {session.phase === 'playing' && (
            <GamePlayScreen
              completedStages={session.completedStages}
              isSpinning={isSpinning}
              spinKey={spinKey}
              isMuted={isMuted}
              onAdvance={handleAdvance}
              onFinishEarly={handleFinishEarly}
              onToggleMute={handleToggleMute}
              onOpenAbout={() => setActiveModal('about')}
            />
          )}

          {session.phase === 'summary' && (
            <SummaryScreen
              completedStages={session.completedStages}
              endedEarly={session.endedEarly}
              onRestart={handleRestart}
              onBackToTitle={handleBackToTitle}
              onOpenSupport={() => setActiveModal('support')}
            />
          )}
        </div>
      </div>

      {/* Accessible Modals */}
      {activeModal === 'support' && <SupportModal onClose={() => setActiveModal('none')} />}
      {activeModal === 'about' && <AboutSimulationModal onClose={() => setActiveModal('none')} />}
    </div>
  );
}
