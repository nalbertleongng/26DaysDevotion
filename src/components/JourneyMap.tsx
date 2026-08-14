import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Map, ZoomIn, ZoomOut, Maximize, RotateCcw } from 'lucide-react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import journeyMapImage1 from '@/assets/journey-map.jpg';
import journeyMapImage2 from '@/assets/journey-map-2.jpg';
import { journeyDays, JourneyDay } from '@/data/journeyData';
import { DayMarker } from './DayMarker';
import { DayModal } from './DayModal';
import { WelcomeScreen } from './WelcomeScreen';
import { ResetModal } from './ResetModal';
import { Button } from '@/components/ui/button';

import { treasures, Treasure } from '@/data/treasureData';
import { TreasureMarker } from './TreasureMarker';
import { TreasureModal } from './TreasureModal';

const mapImages = [journeyMapImage1, journeyMapImage2];


export const JourneyMap = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedDay, setSelectedDay] = useState<JourneyDay | null>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [currentMap, setCurrentMap] = useState<1 | 2>(1);
  const [localDays, setLocalDays] = useState<JourneyDay[]>(journeyDays);
  const [foundTreasures, setFoundTreasures] = useState<string[]>([]);
  const [selectedTreasure, setSelectedTreasure] = useState<Treasure | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);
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

  const handleReset = () => {
    localStorage.removeItem('journeyProgress');
    localStorage.removeItem('journeyVisited');
    localStorage.removeItem('foundTreasures');
    localStorage.removeItem('journeyNotes');
    setCompletedDays([]);
    setFoundTreasures([]);
    setShowWelcome(true);
    setShowResetModal(false);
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
    <div className="relative w-full h-[100dvh] overflow-hidden bg-background">
      {/* Scrollable Map Content */}
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit={true}
        doubleClick={{ mode: 'zoomIn' }}
        wheel={{ step: 0.1 }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
              <div
                ref={mapContainerRef}
                className="relative w-full min-w-[1240px] map-content-container"
                style={{
                  aspectRatio: '4364 / 3088',
                }}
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
                      className="w-full h-full object-contain bg-background pointer-events-none"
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
            </TransformComponent>

            {/* Zoom Controls (Top Right) */}
            <motion.div
              className="fixed top-20 right-4 flex flex-col gap-2 z-40 pointer-events-none"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="bg-card/90 backdrop-blur-sm p-1.5 rounded-2xl shadow-card flex flex-col gap-1 pointer-events-auto">
                <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0" onClick={() => zoomIn()}>
                  <ZoomIn className="w-5 h-5 text-foreground/80" />
                </Button>
                <div className="h-px bg-border/50 mx-2" />
                <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0" onClick={() => resetTransform()}>
                  <Maximize className="w-4 h-4 text-foreground/80" />
                </Button>
                <div className="h-px bg-border/50 mx-2" />
                <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0" onClick={() => zoomOut()}>
                  <ZoomOut className="w-5 h-5 text-foreground/80" />
                </Button>
                <div className="h-px bg-border/50 mx-2" />
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => setShowResetModal(true)}>
                  <RotateCcw className="w-4 h-4 text-muted-foreground/60 hover:text-red-400 transition-colors" />
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </TransformWrapper>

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
      </motion.div>

      {/* Map Navigation - Left Arrow */}
      <motion.div
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 pointer-events-none"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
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
      </motion.div>

      {/* Map Navigation - Right Arrow */}
      <motion.div
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 pointer-events-none"
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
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

      {/* Map Indicator - Bottom Center */}
      <motion.div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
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
      </motion.div>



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

      {/* Reset Modal */}
      <ResetModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        onConfirm={handleReset}
      />


    </div>

  );
};
