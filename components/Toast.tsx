import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
    message: string | null;
    onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000); // Auto hide after 5 seconds
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: -50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -50, scale: 0.9 }}
                    className="fixed top-24 left-0 right-0 z-[110] flex justify-center px-4 pointer-events-none"
                >
                    <div className="bg-white/95 backdrop-blur-xl border border-blue-200 p-4 md:p-5 rounded-2xl shadow-2xl max-w-lg w-full pointer-events-auto flex items-start gap-4 relative overflow-hidden">
                        {/* Accent Bar */}
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-600 to-sky-400" />

                        <div className="p-2 bg-blue-50 rounded-full shrink-0 border border-blue-100">
                            <CheckCircle2 size={22} className="text-blue-600" />
                        </div>

                        <div className="flex-1 pt-0.5">
                            <h3 className="font-bold text-slate-900 text-base md:text-lg mb-1">Update</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">{message}</p>
                        </div>

                        <button
                            type="button"
                            aria-label="Close notification"
                            onClick={onClose}
                            className="text-slate-400 hover:text-slate-700 transition-colors p-1"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
