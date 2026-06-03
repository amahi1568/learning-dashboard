'use client';

import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

export function HeroTile() {
  const userName = 'there';
  const streak = 12;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-gray-800 p-8 lg:col-span-2"
      whileHover={{ scale: 1.02 }}
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-0"
        whileHover={{ opacity: 0.1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />
      </motion.div>

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{userName}</span>!
          </h2>
        </div>

        <div className="flex items-center gap-2 text-lg">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Flame className="w-6 h-6 text-orange-500" />
          </motion.div>
          <span className="text-gray-300">
            <span className="font-bold text-orange-400">{streak} day</span> streak
          </span>
        </div>

        <p className="text-gray-400 text-sm">Keep up the momentum and master new skills today!</p>
      </div>
    </motion.div>
  );
}
