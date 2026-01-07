import { motion } from 'framer-motion';
import { MapPin, Heart, Book, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const features = [
    { icon: Heart, text: '靈修心態與啟程' },
    { icon: MapPin, text: '禱告深化與對話' },
    { icon: Book, text: '讀經默想與更新' },
    { icon: Sparkles, text: '生命操練與恆毅' },
  ];

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-journey-teal via-background to-journey-mint 
        flex items-center justify-center p-6 z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="max-w-md w-full text-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
      >
        {/* Logo/Title */}
        <motion.div
          className="mb-8"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="inline-block px-4 py-2 bg-primary rounded-2xl mb-4">
            <span className="text-primary-foreground font-display text-sm">26天靈命成長之旅</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-3">
            與神一對一
          </h1>
          <p className="text-lg text-muted-foreground font-body">
            踏上探索信仰的奇妙旅程
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          className="grid grid-cols-2 gap-3 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.text}
              className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 shadow-card"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
            >
              <feature.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-body text-card-foreground">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Button
            onClick={onStart}
            className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 
              text-primary-foreground font-display text-lg shadow-glow
              transition-all hover:scale-105 active:scale-95"
          >
            開始旅程
            <Sparkles className="w-5 h-5 ml-2" />
          </Button>
          
          <p className="text-xs text-muted-foreground mt-4 font-body">
            點擊地圖上的標記，開始你的每日探索
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
