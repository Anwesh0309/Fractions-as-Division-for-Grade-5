import React, { createContext, useContext, useState, useEffect } from 'react';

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

export function JourneyProvider({ children }) {
  // Clear any existing localStorage progress on entry so user starts 100% fresh
  useEffect(() => {
    localStorage.removeItem('intellia_unlocked_phases');
    localStorage.removeItem('intellia_completed_phases');
    localStorage.removeItem('intellia_unlocked_phases_v2');
    localStorage.removeItem('intellia_completed_phases_v2');
  }, []);

  const [currentPhase, setCurrentPhase] = useState('intro');
  const [unlockedPhases, setUnlockedPhases] = useState(INITIAL_UNLOCKS);
  const [completedPhases, setCompletedPhases] = useState(INITIAL_COMPLETIONS);
  const [simulateStationsVisited, setSimulateStationsVisited] = useState({
    A: false, B: false, C: false, D: false
  });

  const completePhase = (phaseKey) => {
    setCompletedPhases(prev => ({ ...prev, [phaseKey]: true }));
    
    // Sequential Unlock Next Phase
    if (phaseKey === 'intro') {
      setUnlockedPhases(prev => ({ ...prev, wonder: true }));
    } else if (phaseKey === 'wonder') {
      setUnlockedPhases(prev => ({ ...prev, story: true }));
    } else if (phaseKey === 'story') {
      setUnlockedPhases(prev => ({ ...prev, simulate: true }));
    } else if (phaseKey === 'simulate') {
      setUnlockedPhases(prev => ({ ...prev, play: true }));
    } else if (phaseKey === 'play') {
      setUnlockedPhases(prev => ({ ...prev, reflect: true }));
    }
  };

  const navigateToPhase = (phaseKey) => {
    if (unlockedPhases[phaseKey]) {
      setCurrentPhase(phaseKey);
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
    setCurrentPhase('intro');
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
