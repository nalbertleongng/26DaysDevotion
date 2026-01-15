import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, ChevronLeft, ChevronRight, Map, Archive } from 'lucide-react';
import journeyMapImage1 from '@/assets/journey-map.jpg';
import journeyMapImage2 from '@/assets/journey-map-2.jpg';
import { journeyDays, JourneyDay } from '@/data/journeyData';
import { DayMarker } from './DayMarker';
import { DayModal } from './DayModal';
import { ProgressBar } from './ProgressBar';
import { WelcomeScreen } from './WelcomeScreen';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { BackgroundMusic } from './BackgroundMusic';

import { treasures, Treasure } from '@/data/treasureData';
import { TreasureMarker } from './TreasureMarker';
import { TreasureModal } from './TreasureModal';
import { TreasureChestModal } from './TreasureChestModal';

const mapImages = [journeyMapImage1, journeyMapImage2];


export const JourneyMap = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedDay, setSelectedDay] = useState<JourneyDay | null>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [showProgress, setShowProgress] = useState(false);
  const [currentMap, setCurrentMap] = useState<1 | 2>(1);
  const [localDays, setLocalDays] = useState<JourneyDay[]>(journeyDays);
  const [foundTreasures, setFoundTreasures] = useState<string[]>([]);
  const [selectedTreasure, setSelectedTreasure] = useState<Treasure | null>(null);
  const [showTreasureChest, setShowTreasureChest] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);


  // Sync localDays with journeyDays if the data file changes (HMR support)
  useEffect(() => {
    setLocalDays(journeyDays);
  }, [journeyDays]);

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

    // Load found treasures
    const savedTreasures = localStorage.getItem('foundTreasures');
    if (savedTreasures) {
      setFoundTreasures(JSON.parse(savedTreasures));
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
    if (selectedDay) {
      if (completedDays.includes(selectedDay.day)) {
        setCompletedDays(completedDays.filter(d => d !== selectedDay.day));
      } else {
        setCompletedDays([...completedDays, selectedDay.day]);
      }
      setSelectedDay(null);
    }
  };

  const handleTreasureClick = (treasure: Treasure) => {
    setSelectedTreasure(treasure);
    if (!foundTreasures.includes(treasure.id)) {
      const newFound = [...foundTreasures, treasure.id];
      setFoundTreasures(newFound);
      localStorage.setItem('foundTreasures', JSON.stringify(newFound));
    }
  };




  const currentMapDays = localDays.filter(day => day.map === currentMap);
  const currentMapTreasures = treasures.filter(t => t.map === currentMap);


  return (
    <div className="relative w-full h-screen overflow-auto bg-background scrollbar-hide">
      {/* Scrollable Map Content */}
      <div
        ref={mapContainerRef}
        className="relative min-w-[1240px] w-full aspect-video mx-auto overflow-hidden map-content-container"
        style={{ height: 'max-content', minHeight: '100vh' }}
      >
        {/* Map Image Layer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMap}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={mapImages[currentMap - 1]}
              alt={`26天靈命成長之旅地圖 - 第${currentMap}部分`}
              className="w-full h-full object-contain bg-background"
            />
            {/* Overlay for better marker visibility */}
            <div className="absolute inset-0 bg-background/5 pointer-events-none" />
          </motion.div>
        </AnimatePresence>

        {/* Day Markers Layer */}
        <div className="absolute inset-0 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMap}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0"
            >
              {currentMapDays.map((day) => (
                <div key={day.day} className="pointer-events-auto">
                  <DayMarker
                    day={day}
                    isCompleted={completedDays.includes(day.day)}
                    isActive={!completedDays.includes(day.day)}
                    onClick={() => handleDayClick(day)}
                  />
                </div>
              ))}

              {/* Treasure Markers */}
              {currentMapTreasures.map((treasure) => (
                <div key={treasure.id} className="pointer-events-auto">
                  <TreasureMarker
                    treasure={treasure}
                    isFound={foundTreasures.includes(treasure.id)}
                    onClick={() => handleTreasureClick(treasure)}
                  />
                </div>
              ))}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* FIXED UI OVERLAYS */}

      {/* Top Bar - Fixed to Screen */}
      <motion.div
        className="fixed top-4 left-4 right-4 flex justify-between items-start z-40 pointer-events-none"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {/* Title Badge */}
        <div className="bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-card pointer-events-auto">
          <h1 className="font-display font-bold text-lg text-card-foreground">
            與神一對一
          </h1>
          <p className="text-xs text-muted-foreground">26天靈命成長之旅</p>
        </div>

        {/* Controls */}
        <div className="flex gap-2 pointer-events-auto">
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl bg-card/90 backdrop-blur-sm border-0 shadow-card"
            onClick={() => setShowTreasureChest(true)}
          >
            <Archive className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl bg-card/90 backdrop-blur-sm border-0 shadow-card"
            onClick={() => setShowProgress(!showProgress)}
          >
            <Info className="w-5 h-5" />
          </Button>
          <BackgroundMusic />
        </div>
      </motion.div>

      {/* Map Navigation - Fixed to Screen */}
      <motion.div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 pointer-events-none"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-card/90 backdrop-blur-sm border-0 shadow-card h-12 w-12 pointer-events-auto"
          onClick={() => setCurrentMap(1)}
          disabled={currentMap === 1}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        <div className="bg-card/90 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-card flex items-center gap-3 pointer-events-auto">
          <Map className="w-5 h-5 text-primary" />
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentMap(1)}
              className={`w-3 h-3 rounded-full transition-all ${currentMap === 1
                ? 'bg-primary scale-125'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
            />
            <button
              onClick={() => setCurrentMap(2)}
              className={`w-3 h-3 rounded-full transition-all ${currentMap === 2
                ? 'bg-primary scale-125'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
            />
          </div>
          <span className="text-sm font-medium text-card-foreground">
            地圖 {currentMap}/2
          </span>
          <span className="text-xs text-muted-foreground">
            {currentMap === 1 ? '第1-14天' : '第15-26天'}
          </span>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-card/90 backdrop-blur-sm border-0 shadow-card h-12 w-12 pointer-events-auto"
          onClick={() => setCurrentMap(2)}
          disabled={currentMap === 2}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Progress Panel */}
      <AnimatePresence>
        {showProgress && (
          <motion.div
            className="fixed top-20 right-4 w-64 z-50 pointer-events-auto"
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

      {/* Treasure Modal */}
      <TreasureModal
        treasure={selectedTreasure}
        onClose={() => setSelectedTreasure(null)}
      />

      {/* Treasure Chest (Collection) Modal */}
      <TreasureChestModal
        isOpen={showTreasureChest}
        onClose={() => setShowTreasureChest(false)}
        foundTreasures={foundTreasures}
        allTreasures={treasures}
      />
    </div>

  );
};
