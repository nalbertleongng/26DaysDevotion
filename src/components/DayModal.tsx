import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, MapPin, Check, ChevronRight, PenTool, RotateCcw, Play } from 'lucide-react';
import { JourneyDay, journeyPhases } from '@/data/journeyData';
import { Button } from '@/components/ui/button';
import { Capacitor } from '@capacitor/core';

interface DayModalProps {
  day: JourneyDay | null;
  isCompleted: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const openYouTubeExternal = async (videoId: string) => {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  if (Capacitor.isNativePlatform()) {
    const { Browser } = await import('@capacitor/browser');
    await Browser.open({ url });
  } else {
    window.open(url, '_blank');
  }
};

export const DayModal = ({ day, isCompleted, onClose, onComplete }: DayModalProps) => {
  const [note, setNote] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const isNative = Capacitor.isNativePlatform();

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
          className="bg-card rounded-3xl shadow-card max-w-lg w-full overflow-hidden flex flex-col max-h-[90dvh]"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-primary to-secondary p-6 relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-card/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-card/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <button
              onClick={onClose}
              aria-label="關閉"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors z-10"
            >
              <X className="w-4 h-4 text-card" />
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

          {/* Scrollable Container */}
          <div className="overflow-y-auto flex-1 w-full">
            {/* Video Section */}
            {day.youtubeVideoId && (
            isNative ? (
              /* Native: show thumbnail with play button, opens in external browser */
              <button
                onClick={() => openYouTubeExternal(day.youtubeVideoId!)}
                className="w-full aspect-video bg-black relative group cursor-pointer"
              >
                <img
                  src={`https://img.youtube.com/vi/${day.youtubeVideoId}/hqdefault.jpg`}
                  alt="YouTube video thumbnail"
                  className="w-full h-full object-cover"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-active:bg-black/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                </div>
                {/* "Open in YouTube" label */}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  在 YouTube 中觀看
                </div>
              </button>
            ) : (
              /* Web: standard YouTube embed */
              <div className="w-full aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${day.youtubeVideoId}?playsinline=1&rel=0`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            )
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
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
