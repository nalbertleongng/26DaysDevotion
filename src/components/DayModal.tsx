import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, MapPin, Check, ChevronRight, PenTool, RotateCcw } from 'lucide-react';
import { JourneyDay, journeyPhases } from '@/data/journeyData';
import { Button } from '@/components/ui/button';

interface DayModalProps {
  day: JourneyDay | null;
  isCompleted: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export const DayModal = ({ day, isCompleted, onClose, onComplete }: DayModalProps) => {
  const [note, setNote] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (day) {
      const savedNotes = localStorage.getItem('journeyNotes');
      if (savedNotes) {
        const notes = JSON.parse(savedNotes);
        setNote(notes[day.day] || '');
      } else {
        setNote('');
      }
    }
  }, [day]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newNote = e.target.value;
    setNote(newNote);

    if (day) {
      const savedNotes = localStorage.getItem('journeyNotes');
      const notes = savedNotes ? JSON.parse(savedNotes) : {};
      notes[day.day] = newNote;
      localStorage.setItem('journeyNotes', JSON.stringify(notes));
    }
  };

  if (!day) return null;

  const phase = journeyPhases[day.phase];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-card rounded-3xl shadow-card max-w-lg w-full overflow-hidden"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-primary to-secondary p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-card/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-card/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <button
              onClick={onClose}
              className="absolute top-2 right-2 w-12 h-12 rounded-full bg-card/20 
                hover:bg-card/40 transition-colors flex items-center justify-center text-card"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative">
              <span className="inline-block px-3 py-1 bg-card/20 rounded-full text-xs font-body text-card mb-2">
                {phase.name} · {phase.range}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-card mb-1">
                Day {day.day}
              </h2>
              <h3 className="text-xl font-display text-card/90">{day.title}</h3>
            </div>
          </div>

          {/* Video Section */}
          {day.youtubeVideoId && (
            <div className="w-full aspect-video bg-black">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube-nocookie.com/embed/${day.youtubeVideoId}?origin=capacitor://localhost`}
                title="YouTube video player"
                frameBorder="0"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          )}

          {/* Content */}
          <div className="p-6 space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body">景點名稱</p>
                <p className="font-display text-lg text-card-foreground">{day.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body">默想經文</p>
                <p className="font-display text-lg text-card-foreground">{day.scripture}</p>
              </div>
            </div>

            <div className="bg-muted rounded-2xl p-4">
              <p className="text-muted-foreground font-body leading-relaxed">
                {day.description}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <PenTool className="w-5 h-5 text-primary" />
              </div>
              <div className="w-full">
                <p className="text-sm text-muted-foreground font-body mb-2">靈修筆記</p>
                <motion.textarea
                  value={note}
                  onChange={handleNoteChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  animate={{ height: isFocused ? '16rem' : '8rem' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  placeholder="在這裡記錄你的領受..."
                  className="w-full p-3 rounded-xl border border-input bg-transparent resize-none focus:outline-none focus:ring-2 focus:ring-ring font-body text-card-foreground"
                />
              </div>
            </div>

            {/* Action Button */}
            <Button
              onClick={onComplete}
              className={`w-full h-14 rounded-2xl font-display text-lg transition-all
                ${isCompleted
                  ? 'bg-marker-completed hover:bg-marker-completed/90'
                  : 'bg-primary hover:bg-primary/90'
                }`}
            >
              {isCompleted ? (
                <>
                  <RotateCcw className="w-5 h-5 mr-2" />
                  取消完成
                </>
              ) : (
                <>
                  標記為完成
                  <Check className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
