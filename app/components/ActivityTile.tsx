'use client';

import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

export function ActivityTile() {
  // Generate activity data for 30 days
  const activityData = Array.from({ length: 30 }, () =>
    Math.floor(Math.random() * 10)
  );

  const maxActivity = Math.max(...activityData);
  const currentStreak = 12;

  const getIntensityColor = (level: number) => {
    if (level === 0) return 'bg-gray-800';
    if (level <= 3) return 'bg-green-900';
    if (level <= 6) return 'bg-green-700';
    if (level <= 8) return 'bg-green-600';
    return 'bg-green-500';
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="rounded-2xl bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 p-8 lg:col-span-2"
    >
      <div className="space-y-6">
        {/* Streak counter */}
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Flame className="w-6 h-6 text-orange-500" />
          </motion.div>
          <div>
            <p className="text-gray-400 text-sm">Current Streak</p>
            <p className="text-xl font-bold text-white">
              <span className="text-orange-400">{currentStreak}</span> days
            </p>
          </div>
        </div>

        {/* Activity grid */}
        <div>
          <p className="text-sm text-gray-400 mb-4">Last 30 days activity</p>
          <div className="grid grid-cols-6 gap-2">
            {activityData.map((level, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                className={`w-6 h-6 rounded-sm cursor-pointer transition-all hover:scale-125 ${getIntensityColor(level)}`}
                title={`Activity: ${level}/10`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
