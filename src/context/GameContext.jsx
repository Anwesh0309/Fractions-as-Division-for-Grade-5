import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export function GameProvider({ children }) {
  // Clear any existing localStorage game state on entry
  useEffect(() => {
    localStorage.removeItem('intellia_xp');
    localStorage.removeItem('intellia_world_scores');
  }, []);

  const [xp, setXp] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [currentWorldId, setCurrentWorldId] = useState(1);
  const [worldScores, setWorldScores] = useState({});
  const [studentName, setStudentName] = useState("Alex");

  const recordAnswer = (isCorrect, worldId) => {
    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);

      let earnedXp = 10;
      if (newStreak === 3) earnedXp += 5;
      if (newStreak === 5) earnedXp += 10;
      if (newStreak >= 8) earnedXp += 15;

      setXp(prev => prev + earnedXp);
    } else {
      setStreak(0);
      setHearts(prev => Math.max(0, prev - 1));
    }
  };

  const finishWorldAttempt = (worldId, correctCount, totalCount) => {
    const accuracy = totalCount > 0 ? (correctCount / totalCount) * 100 : 0;
    let starsEarned = 1;
    if (accuracy >= 80) starsEarned = 3;
    else if (accuracy >= 50) starsEarned = 2;

    setWorldScores(prev => ({
      ...prev,
      [worldId]: {
        correct: correctCount,
        total: totalCount,
        accuracy: Math.round(accuracy),
        stars: Math.max(prev[worldId]?.stars || 0, starsEarned)
      }
    }));
  };

  const resetSingleWorld = (worldId) => {
    setWorldScores(prev => {
      const updated = { ...prev };
      delete updated[worldId];
      return updated;
    });
    setHearts(3);
    setStreak(0);
  };

  const resetWorldState = () => {
    setHearts(3);
    setStreak(0);
  };

  const resetAllGameProgress = () => {
    setXp(0);
    setHearts(3);
    setStreak(0);
    setMaxStreak(0);
    setWorldScores({});
    localStorage.removeItem('intellia_xp');
    localStorage.removeItem('intellia_world_scores');
  };

  const getTotalStars = () => {
    return Object.values(worldScores).reduce((acc, curr) => acc + (curr.stars || 0), 0);
  };

  return (
    <GameContext.Provider value={{
      xp,
      hearts,
      streak,
      maxStreak,
      currentWorldId,
      setCurrentWorldId,
      worldScores,
      studentName,
      setStudentName,
      recordAnswer,
      finishWorldAttempt,
      resetSingleWorld,
      resetWorldState,
      resetAllGameProgress,
      getTotalStars
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
