import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SceneCanvas } from './components/three/SceneCanvas';
import { VillageBackdrop } from './components/stages/VillageBackdrop';
import { GreetingStage } from './components/stages/GreetingStage';
import { QuestionStage } from './components/stages/QuestionStage';
import { EnvelopeShuffleStage } from './components/stages/EnvelopeShuffleStage';
import { RevealAndClaimStage, CompleteStage } from './components/stages/RevealAndClaimStage';
import { ResetStage } from './components/stages/ResetStage';
import { FormStatusStage } from './components/stages/FormStatusStage';
import { festiveAudio } from './utils/sound';
import { MYNTRA_VOUCHER, type AppStage, type GiftVoucher, type ClaimFormData } from './types/gift';

const STORAGE_UNLOCKED_KEY = 'secret_santa_unlocked';
const STORAGE_CLAIMED_KEY = 'secret_santa_claimed';

function getInitialRouteAndState(): {
  isResetRoute: boolean;
  isFormRoute: boolean;
  initialStage: AppStage;
  initialUnlocked: boolean;
  initialClaim: ClaimFormData | null;
} {
  const path = window.location.pathname.replace(/\/+$/, '');
  const isResetRoute = path === '/reset';
  const isFormRoute = path === '/form';

  const unlocked = localStorage.getItem(STORAGE_UNLOCKED_KEY) === 'true';
  let claimedData: ClaimFormData | null = null;
  try {
    const raw = localStorage.getItem(STORAGE_CLAIMED_KEY);
    if (raw) claimedData = JSON.parse(raw) as ClaimFormData;
  } catch {
    claimedData = null;
  }

  if (claimedData) {
    return {
      isResetRoute,
      isFormRoute,
      initialStage: 'complete',
      initialUnlocked: true,
      initialClaim: claimedData,
    };
  }

  if (unlocked) {
    return {
      isResetRoute,
      isFormRoute,
      initialStage: 'shuffle',
      initialUnlocked: true,
      initialClaim: null,
    };
  }

  return {
    isResetRoute,
    isFormRoute,
    initialStage: 'greeting',
    initialUnlocked: false,
    initialClaim: null,
  };
}

export function App() {
  const init = getInitialRouteAndState();

  const [isResetRoute, setIsResetRoute] = useState(init.isResetRoute);
  const [isFormRoute, setIsFormRoute] = useState(init.isFormRoute);
  const [stage, setStage] = useState<AppStage>(init.initialStage);
  const [restoredCongrats, setRestoredCongrats] = useState(init.initialUnlocked);
  const [selectedVoucher, setSelectedVoucher] = useState<GiftVoucher | null>(
    init.initialUnlocked ? MYNTRA_VOUCHER : null
  );
  const [claimData, setClaimData] = useState<ClaimFormData | null>(init.initialClaim);
  const [soundOn, setSoundOn] = useState(false);

  const handleToggleSound = () => {
    const active = festiveAudio.toggle();
    setSoundOn(active);
  };

  const handleBegin = () => {
    festiveAudio.start();
    setSoundOn(true);
    setStage('question');
  };

  const handleAcceptGift = () => {
    setSelectedVoucher(null);
    setRestoredCongrats(false);
    setStage('shuffle');
  };

  const handleEnvelopePicked = () => {
    localStorage.setItem(STORAGE_UNLOCKED_KEY, 'true');
  };

  const handleResetSuccess = () => {
    localStorage.removeItem(STORAGE_UNLOCKED_KEY);
    localStorage.removeItem(STORAGE_CLAIMED_KEY);
    window.history.replaceState({}, '', '/');
    setIsResetRoute(false);
    setRestoredCongrats(false);
    setSelectedVoucher(null);
    setClaimData(null);
    setStage('greeting');
  };

  const handleResetCancel = () => {
    window.history.replaceState({}, '', '/');
    setIsResetRoute(false);
  };

  const handleFormBack = () => {
    window.history.replaceState({}, '', '/');
    setIsFormRoute(false);
  };

  const isSpecialRoute = isResetRoute || isFormRoute;

  return (
    <div className="app-shell">
      {/* Keep Backdrop & Snowfall Mounted Always with valid dimensions (hidden via opacity during shuffle) */}
      <div
        style={{
          opacity: !isSpecialRoute && stage === 'shuffle' ? 0 : 1,
          pointerEvents: 'none',
          transition: 'opacity 0.4s ease',
        }}
      >
        <VillageBackdrop stage={isSpecialRoute ? 'greeting' : stage} />
        <SceneCanvas />
      </div>

      {/* Top Subtle Sound Toggle */}
      <button
        onClick={handleToggleSound}
        aria-label={soundOn ? 'Mute festive music' : 'Play festive music'}
        style={{
          position: 'fixed',
          top: '1.15rem',
          right: '1.15rem',
          zIndex: 30,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.5rem 0.9rem',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.85)',
          border: '1px solid rgba(180, 130, 35, 0.35)',
          color: '#7f1d1d',
          fontSize: '0.8rem',
          fontWeight: 500,
          cursor: 'pointer',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 14px rgba(15, 23, 42, 0.08)',
        }}
      >
        {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
      </button>

      {/* Center Stage UI Overlays */}
      <main className="ui-layer">
        {isResetRoute ? (
          <ResetStage onResetSuccess={handleResetSuccess} onCancel={handleResetCancel} />
        ) : isFormRoute ? (
          <FormStatusStage claimData={claimData} onBack={handleFormBack} />
        ) : (
          <>
            {stage === 'greeting' && <GreetingStage key="greeting" onContinue={handleBegin} />}
            {stage === 'question' && <QuestionStage key="question" onAccept={handleAcceptGift} />}
            {stage === 'shuffle' && (
              <EnvelopeShuffleStage
                key="shuffle"
                initialCongrats={restoredCongrats}
                onEnvelopePicked={handleEnvelopePicked}
                onRevealComplete={(voucher) => {
                  setSelectedVoucher(voucher);
                  setStage('reveal');
                }}
              />
            )}
            {stage === 'reveal' && selectedVoucher && (
              <RevealAndClaimStage
                key="reveal"
                voucher={selectedVoucher}
                onSuccess={(data) => {
                  localStorage.setItem(STORAGE_CLAIMED_KEY, JSON.stringify(data));
                  setClaimData(data);
                  setStage('complete');
                }}
              />
            )}
            {stage === 'complete' && selectedVoucher && claimData && (
              <CompleteStage key="complete" voucher={selectedVoucher} claimData={claimData} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
