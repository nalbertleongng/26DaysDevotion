import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ResetModal = ({ isOpen, onClose, onConfirm }: ResetModalProps) => {
  const [confirmText, setConfirmText] = useState("");
  const CONFIRM_WORD = "重新開始";

  const handleConfirm = () => {
    if (confirmText === CONFIRM_WORD) {
      onConfirm();
      setConfirmText("");
    }
  };

  const handleClose = () => {
    onClose();
    setConfirmText("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="bg-card rounded-3xl shadow-card max-w-md w-full p-6"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-card-foreground">重新開始旅程</h3>
                <p className="text-sm text-muted-foreground">此操作無法復原</p>
              </div>
              <button
                onClick={handleClose}
                aria-label="關閉"
                className="ml-auto w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Warning */}
            <div className="bg-muted rounded-2xl p-4 mb-5">
              <p className="text-sm text-muted-foreground leading-relaxed">
                這將會清除你所有的進度，包括已完成的天數、找到的寶藏和所有靈修筆記。此操作<strong className="text-red-500">無法復原</strong>。
              </p>
            </div>

            {/* Confirmation input */}
            <p className="text-sm text-muted-foreground mb-2">
              請輸入 <span className="font-bold text-card-foreground">重新開始</span> 以確認：
            </p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="重新開始"
              className="w-full p-3 rounded-xl border border-input bg-transparent text-card-foreground focus:outline-none focus:ring-2 focus:ring-ring mb-4 font-body text-center"
              autoFocus
            />

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1 h-12 rounded-2xl font-body"
              >
                取消
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={confirmText !== CONFIRM_WORD}
                className="flex-1 h-12 rounded-2xl font-body bg-red-500 hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                重新開始
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
