import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, RotateCcw, Info } from 'lucide-react';
import journeyMapImage from '@/assets/journey-map.jpg';
import { journeyDays, JourneyDay } from '@/data/journeyData';
import { DayMarker } from './DayMarker';
import { DayModal } from './DayModal';
import { ProgressBar } from './ProgressBar';
import { WelcomeScreen } from './WelcomeScreen';
import { Button } from '@/components/ui/button';

export const JourneyMap = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedDay, setSelectedDay] = useState<JourneyDay | null>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [showProgress, setShowProgress] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('journeyProgress');
    if (saved) {
      setCompletedDays(JSON.parse(saved));
    }
    const hasVisited = localStorage.getItem('journeyVisited');
    if (hasVisited) {
      setShowWelcome(false);
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    if (completedDays.length > 0) {
      localStorage.setItem('journeyProgress', JSON.stringify(completedDays));
    }
  }, [completedDays]);

  const handleStart = () => {
    setShowWelcome(false);
    localStorage.setItem('journeyVisited', 'true');
  };

  const handleDayClick = (day: JourneyDay) => {
    setSelectedDay(day);
  };

  const handleComplete = () => {
    if (selectedDay && !completedDays.includes(selectedDay.day)) {
      setCompletedDays([...completedDays, selectedDay.day]);
    }
    setSelectedDay(null);
  };

  const handleReset = () => {
    if (confirm('確定要重置進度嗎？')) {
      setCompletedDays([]);
      localStorage.removeItem('journeyProgress');
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* Map Image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={journeyMapImage}
          alt="26天靈命成長之旅地圖"
          className="w-full h-full object-cover"
        />
        {/* Overlay for better marker visibility */}
        <div className="absolute inset-0 bg-background/10" />
      </motion.div>

      {/* Day Markers */}
      <div className="absolute inset-0">
        {journeyDays.map((day) => (
          <DayMarker
            key={day.day}
            day={day}
            isCompleted={completedDays.includes(day.day)}
            isActive={!completedDays.includes(day.day)}
            onClick={() => handleDayClick(day)}
          />
        ))}
      </div>

      {/* Top Bar */}
      <motion.div
        className="absolute top-4 left-4 right-4 flex justify-between items-start z-40"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {/* Title Badge */}
        <div className="bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-card">
          <h1 className="font-display font-bold text-lg text-card-foreground">
            與神一對一
          </h1>
          <p className="text-xs text-muted-foreground">26天靈命成長之旅</p>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl bg-card/90 backdrop-blur-sm border-0 shadow-card"
            onClick={() => setShowProgress(!showProgress)}
          >
            <Info className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl bg-card/90 backdrop-blur-sm border-0 shadow-card"
            onClick={handleReset}
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>

      {/* Progress Panel */}
      <AnimatePresence>
        {showProgress && (
          <motion.div
            className="absolute top-20 right-4 w-64 z-40"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
          >
            <ProgressBar completed={completedDays.length} total={26} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Screen */}
      <AnimatePresence>
        {showWelcome && <WelcomeScreen onStart={handleStart} />}
      </AnimatePresence>

      {/* Day Modal */}
      <AnimatePresence>
        {selectedDay && (
          <DayModal
            day={selectedDay}
            isCompleted={completedDays.includes(selectedDay.day)}
            onClose={() => setSelectedDay(null)}
            onComplete={handleComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
