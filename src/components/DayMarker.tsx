import { motion } from 'framer-motion';
import { Check, Lock, MapPin } from 'lucide-react';
import { JourneyDay } from '@/data/journeyData';

interface DayMarkerProps {
  day: JourneyDay;
  isCompleted: boolean;
  isActive: boolean;
  onClick: () => void;
  isDraggable?: boolean;
  onDragEnd?: (dayId: number, x: number, y: number) => void;
}

const phaseColors = {
  heart: 'bg-secondary',
  prayer: 'bg-primary',
  scripture: 'bg-accent',
  life: 'bg-journey-mint',
};

export const DayMarker = ({
  day,
  isCompleted,
  isActive,
  onClick,
  isDraggable,
  onDragEnd
}: DayMarkerProps) => {
  const baseClasses = `
    absolute w-10 h-10 md:w-12 md:h-12 rounded-full 
    flex items-center justify-center cursor-pointer
    transition-all duration-300 font-display font-bold
    border-4 border-card
  `;

  const stateClasses = isCompleted
    ? 'bg-marker-completed text-card'
    : isActive
      ? `${phaseColors[day.phase]} text-card-foreground animate-pulse-glow`
      : 'bg-marker-locked/80 text-muted-foreground hover:bg-marker-locked';

  const handleDragEnd = (_: any, info: any) => {
    if (onDragEnd && isDraggable) {
      // Find the relative container (the map)
      const container = document.querySelector('.map-content-container');
      if (container) {
        const rect = container.getBoundingClientRect();
        // Calculate new percentages
        const x = Math.round(((info.point.x - rect.left) / rect.width) * 1000) / 10;
        const y = Math.round(((info.point.y - rect.top) / rect.height) * 1000) / 10;
        onDragEnd(day.day, x, y);
      }
    }
  };

  return (
    <motion.button
      className={`${baseClasses} ${stateClasses} ${isDraggable ? 'z-50' : ''}`}
      style={{
        left: `${day.position.x}%`,
        top: `${day.position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      drag={isDraggable}
      dragMomentum={false}
      dragElastic={0}
      onDragEnd={handleDragEnd}
      whileHover={{ scale: 1.2, zIndex: 50 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: day.day * 0.05, type: 'spring', stiffness: 260, damping: 20 }}
      onClick={!isDraggable ? onClick : undefined}
    >
      {isCompleted ? (
        <Check className="w-5 h-5 md:w-6 md:h-6" />
      ) : (
        <span className="text-sm md:text-base">{day.day}</span>
      )}

      {/* Floating label on hover */}
      <motion.div
        className="absolute -top-10 left-1/2 -translate-x-1/2 
          bg-card px-3 py-1 rounded-lg shadow-card
          text-xs font-body whitespace-nowrap opacity-0 pointer-events-none
          text-card-foreground"
        whileHover={{ opacity: 1 }}
      >
        <MapPin className="inline w-3 h-3 mr-1" />
        {day.location}
      </motion.div>
    </motion.button>
  );
};
