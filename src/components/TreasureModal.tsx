import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { Treasure } from '@/data/treasureData';

interface TreasureModalProps {
    treasure: Treasure | null;
    onClose: () => void;
}

export const TreasureModal = ({ treasure, onClose }: TreasureModalProps) => {
    if (!treasure) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="bg-card w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative"
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: 50 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Decorative Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/20 to-amber-100/20 pointer-events-none" />

                    {/* Header */}
                    <div className="p-6 pb-2 text-center relative z-10">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
                            <Sparkles className="w-8 h-8 text-yellow-600 fill-yellow-600" />
                        </div>
                        <h2 className="font-display font-bold text-2xl text-yellow-800">
                            發現寶藏！
                        </h2>
                        <p className="text-yellow-700/80 font-medium">你找到了一句珍貴的金句</p>
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 transition-colors flex items-center justify-center"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>

                    {/* Content */}
                    <div className="p-8 pt-4 text-center relative z-10">
                        <div className="bg-white/50 rounded-2xl p-6 border border-yellow-200/50 shadow-inner">
                            <p className="font-display text-xl text-gray-800 leading-relaxed mb-4">
                                "{treasure.scripture}"
                            </p>
                            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                                — {treasure.reference} —
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="mt-6 w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                            收藏寶藏
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
