import React, { useState } from 'react';
import { JourneyProvider, useJourney } from './context/JourneyContext';
import { GameProvider } from './context/GameContext';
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
    <div
      className="h-screen w-screen flex flex-col justify-between overflow-hidden relative select-none"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #341c66 0%, #211145 55%, #120729 100%)' }}
    >
      {/* Floating Translucent Number Watermarks matching screenshot */}
      <div className="bg-glyph top-6 left-12 text-7xl">54</div>
      <div className="bg-glyph top-8 left-1/4 text-6xl">91</div>
      <div className="bg-glyph top-5 left-1/3 text-5xl">11</div>
      <div className="bg-glyph top-6 left-2/5 text-6xl">66</div>
      <div className="bg-glyph top-4 left-1/2 text-7xl">90</div>
      <div className="bg-glyph top-7 right-1/3 text-6xl">64</div>
      <div className="bg-glyph top-5 right-1/4 text-5xl">30</div>
      <div className="bg-glyph top-6 right-12 text-7xl">90</div>

      {/* Header Chrome Controls (Home, 5-Phase Tracker Bar, Mute Toggle) */}
      {showChrome && <HeaderChrome />}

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
