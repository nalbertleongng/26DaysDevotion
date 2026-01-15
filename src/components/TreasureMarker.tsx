import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { Treasure } from '@/data/treasureData';

interface TreasureMarkerProps {
    treasure: Treasure;
    isFound: boolean;
    onClick: () => void;
}

export const TreasureMarker = ({ treasure, isFound, onClick }: TreasureMarkerProps) => {
    if (isFound) return null; // Hide after found, or we could change it to an open chest

    return (
        <motion.button
            className="absolute z-10 w-8 h-8 flex items-center justify-center cursor-pointer group"
            style={{
                left: `${treasure.position.x}%`,
                top: `${treasure.position.y}%`,
                transform: 'translate(-50%, -50%)',
            }}
            onClick={onClick}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
        >
            {/* Glowing background effect */}
            <motion.div
                className="absolute inset-0 bg-yellow-400/30 rounded-full blur-md"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Sparkle Icon */}
            <div className="relative">
                <Sparkles className="w-6 h-6 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)] fill-yellow-300" />

                {/* Tiny random sparkles */}
                <motion.div
                    className="absolute -top-1 -right-1"
                    animate={{
                        scale: [0, 1, 0],
                        rotate: [0, 180],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: 0.5
                    }}
                >
                    <Star className="w-2 h-2 text-white fill-white" />
                </motion.div>

                <motion.div
                    className="absolute -bottom-1 -left-1"
                    animate={{
                        scale: [0, 1, 0],
                        rotate: [0, -180],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: 1.0
                    }}
                >
                    <Star className="w-2 h-2 text-white fill-white" />
                </motion.div>
            </div>
        </motion.button>
    );
};
