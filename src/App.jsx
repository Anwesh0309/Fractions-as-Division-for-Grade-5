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

  const showNavBar = currentPhase !== 'intro';

  return (
    <div className="h-screen w-screen flex flex-col justify-between overflow-hidden relative bg-[#1a1130]">
      {/* Background Oversized Math Glyphs */}
      <div className="bg-glyph top-12 left-10 text-9xl opacity-5">¾</div>
      <div className="bg-glyph bottom-10 right-10 text-[10rem] opacity-5">7÷4</div>
      <div className="bg-glyph top-1/3 right-12 text-8xl opacity-5">a/b</div>
      <div className="bg-glyph bottom-1/3 left-12 text-8xl opacity-5">1 ¾</div>

      {/* Top Persistent Phase Tracker Bar (Hidden during Intro Phase) */}
      {showNavBar && <PhaseTrackerBar />}

      {/* Header Chrome Controls (Home, Curriculum Badge, Mute) */}
      <HeaderChrome onOpenOnboarding={() => setIsOnboardingOpen(true)} />

      {/* Main Phase Viewport Container */}
      <main className="flex-1 flex flex-col justify-center items-center overflow-hidden z-10 p-2">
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
