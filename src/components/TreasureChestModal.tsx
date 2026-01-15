import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Lock } from 'lucide-react';
import { Treasure } from '@/data/treasureData';

interface TreasureChestModalProps {
    isOpen: boolean;
    onClose: () => void;
    foundTreasures: string[];
    allTreasures: Treasure[];
}

export const TreasureChestModal = ({ isOpen, onClose, foundTreasures, allTreasures }: TreasureChestModalProps) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="bg-card w-full max-w-2xl h-[80vh] rounded-3xl overflow-hidden shadow-2xl relative flex flex-col"
                        initial={{ scale: 0.9, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 50 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="p-6 pb-4 border-b border-border/50 flex justify-between items-center bg-card z-10">
                            <div>
                                <h2 className="font-display font-bold text-2xl text-card-foreground flex items-center gap-2">
                                    <Sparkles className="w-6 h-6 text-yellow-500" />
                                    我的寶藏箱
                                </h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    收集進度: {foundTreasures.length} / {allTreasures.length}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-muted/50 hover:bg-muted transition-colors flex items-center justify-center"
                            >
                                <X className="w-5 h-5 text-muted-foreground" />
                            </button>
                        </div>

                        {/* Content Scroll Area */}
                        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {allTreasures.map((treasure) => {
                                    const isFound = foundTreasures.includes(treasure.id);

                                    return (
                                        <div
                                            key={treasure.id}
                                            className={`
                                                relative p-5 rounded-2xl border transition-all duration-300
                                                ${isFound
                                                    ? 'bg-card border-yellow-200/50 shadow-sm hover:shadow-md'
                                                    : 'bg-muted/30 border-dashed border-border'
                                                }
                                            `}
                                        >
                                            {isFound ? (
                                                <>
                                                    <div className="flex justify-between items-start mb-3">
                                                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 shadow-sm">
                                                            <Sparkles className="w-4 h-4" />
                                                        </span>
                                                        <span className="text-xs font-bold text-yellow-600/80 bg-yellow-50 px-2 py-1 rounded-full uppercase tracking-wider">
                                                            {treasure.reference}
                                                        </span>
                                                    </div>
                                                    <p className="font-display text-lg text-card-foreground leading-relaxed">
                                                        "{treasure.scripture}"
                                                    </p>
                                                </>
                                            ) : (
                                                <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-6 gap-3">
                                                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                                                        <Lock className="w-6 h-6 opacity-50" />
                                                    </div>
                                                    <p className="text-sm font-medium">尚未發現</p>
                                                    <p className="text-xs opacity-50">在地圖中尋找寶藏吧！</p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
