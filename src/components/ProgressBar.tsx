import { motion } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';

interface ProgressBarProps {
  completed: number;
  total: number;
}

export const ProgressBar = ({ completed, total }: ProgressBarProps) => {
  const percentage = Math.round((completed / total) * 100);
  
  return (
    <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          <span className="font-display text-card-foreground">旅程進度</span>
        </div>
        <div className="flex items-center gap-1 text-primary font-display font-bold">
          <Sparkles className="w-4 h-4" />
          {completed}/{total}
        </div>
      </div>
      
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      
      <p className="text-xs text-muted-foreground mt-2 font-body text-center">
        {percentage === 100 
          ? '🎉 恭喜完成全部旅程！' 
          : `還有 ${total - completed} 站等著你探索`
        }
      </p>
    </div>
  );
};
