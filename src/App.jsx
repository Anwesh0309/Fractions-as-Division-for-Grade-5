import React, { useState } from 'react';
import { JourneyProvider, useJourney } from './context/JourneyContext';
import { GameProvider } from './context/GameContext';
import PhaseTrackerBar from './components/shared/PhaseTrackerBar';
import HeaderChrome from './components/shared/HeaderChrome';
import OnboardingModal from './components/onboarding/OnboardingModal';
import IntroScreen from './components/intro/IntroScreen';
import WonderScreen from './components/wonder/WonderScreen';
import StoryCarousel from './components/story/StoryCarousel';
import SimulateScreen from './components/simulate/SimulateScreen';
import WorldSelectScreen from './components/play/WorldSelectScreen';
import QuestionScreen from './components/play/QuestionScreen';
import ReflectScreen from './components/reflect/ReflectScreen';

function MainApp() {
  const { currentPhase } = useJourney();
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [selectedWorldId, setSelectedWorldId] = useState(null);

  const renderActivePhase = () => {
    switch (currentPhase) {
      case 'intro':
        return <IntroScreen />;
      case 'wonder':
        return <WonderScreen />;
      case 'story':
        return <StoryCarousel />;
      case 'simulate':
        return <SimulateScreen />;
      case 'play':
        if (selectedWorldId) {
          return (
            <QuestionScreen
              worldId={selectedWorldId}
              onBackToWorlds={() => setSelectedWorldId(null)}
              onFinishPlay={() => setSelectedWorldId(null)}
            />
          );
        }
        return <WorldSelectScreen onSelectWorld={(id) => setSelectedWorldId(id)} />;
      case 'reflect':
        return <ReflectScreen onOpenOnboarding={() => setIsOnboardingOpen(true)} />;
      default:
        return <IntroScreen />;
    }
  };

  const showChrome = currentPhase !== 'intro';

  return (
    <div className="h-screen w-screen flex flex-col justify-between overflow-hidden relative bg-[#1a1130]">
      {/* Top Persistent Phase Tracker Bar & Header Chrome (Hidden during Intro Phase for clean landing) */}
      {showChrome && (
        <>
          <PhaseTrackerBar />
          <HeaderChrome onOpenOnboarding={() => setIsOnboardingOpen(true)} />
        </>
      )}

      {/* Main Phase Viewport Container */}
      <main className="flex-1 flex flex-col justify-center items-center overflow-hidden z-10 p-0">
        {renderActivePhase()}
      </main>

      {/* Home Onboarding Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <JourneyProvider>
      <GameProvider>
        <MainApp />
      </GameProvider>
    </JourneyProvider>
  );
}
