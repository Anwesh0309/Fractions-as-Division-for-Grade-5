import React, { createContext, useContext, useState, useEffect } from 'react';
import { stopAudio } from '../utils/audio';

const JourneyContext = createContext();

const INITIAL_UNLOCKS = {
  intro: true,
  wonder: false,
  story: false,
  simulate: false,
  play: false,
  reflect: false
};

const INITIAL_COMPLETIONS = {
  intro: false,
  wonder: false,
  story: false,
  simulate: false,
  play: false,
  reflect: false
};

const PHASE_SEQUENCE = {
  intro: 'wonder',
  wonder: 'story',
  story: 'simulate',
  simulate: 'play',
  play: 'reflect'
};

export function JourneyProvider({ children }) {
  useEffect(() => {
    localStorage.removeItem('intellia_unlocked_phases');
    localStorage.removeItem('intellia_completed_phases');
    localStorage.removeItem('intellia_unlocked_phases_v2');
    localStorage.removeItem('intellia_completed_phases_v2');
  }, []);

  const [currentPhase, setCurrentPhaseState] = useState('intro');
  const [unlockedPhases, setUnlockedPhases] = useState(INITIAL_UNLOCKS);
  const [completedPhases, setCompletedPhases] = useState(INITIAL_COMPLETIONS);
  const [simulateStationsVisited, setSimulateStationsVisited] = useState({
    A: false, B: false, C: false, D: false
  });

  // Instant single-click phase completion & navigation handler with audio interruption
  const completePhase = (phaseKey) => {
    stopAudio(); // Stop any ongoing audio narration immediately when phase completes

    const nextPhase = PHASE_SEQUENCE[phaseKey];

    setCompletedPhases(prev => ({ ...prev, [phaseKey]: true }));

    if (nextPhase) {
      setUnlockedPhases(prev => ({ ...prev, [nextPhase]: true }));
      setCurrentPhaseState(nextPhase);
    }
  };

  const navigateToPhase = (phaseKey) => {
    if (unlockedPhases[phaseKey] || phaseKey === 'intro') {
      stopAudio(); // Stop any ongoing audio narration immediately when user switches phase
      setCurrentPhaseState(phaseKey);
    }
  };

  const markStationVisited = (stationId) => {
    setSimulateStationsVisited(prev => {
      const updated = { ...prev, [stationId]: true };
      const allVisited = Object.values(updated).every(Boolean);
      if (allVisited) {
        completePhase('simulate');
      }
      return updated;
    });
  };

  const resetJourney = () => {
    stopAudio();
    setCurrentPhaseState('intro');
    setUnlockedPhases(INITIAL_UNLOCKS);
    setCompletedPhases(INITIAL_COMPLETIONS);
    setSimulateStationsVisited({ A: false, B: false, C: false, D: false });
    localStorage.removeItem('intellia_unlocked_phases');
    localStorage.removeItem('intellia_completed_phases');
    localStorage.removeItem('intellia_unlocked_phases_v2');
    localStorage.removeItem('intellia_completed_phases_v2');
  };

  return (
    <JourneyContext.Provider value={{
      currentPhase,
      setCurrentPhase: navigateToPhase,
      unlockedPhases,
      completedPhases,
      completePhase,
      simulateStationsVisited,
      markStationVisited,
      resetJourney
    }}>
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  return useContext(JourneyContext);
}
