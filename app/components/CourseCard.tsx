'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Course } from '@/app/types';

interface CourseCardProps {
  course: Course;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  // Get icon component dynamically
  const iconComponent =
    Icons[course.icon_name as keyof typeof Icons] || Icons.BookOpen;
  const Icon = iconComponent as React.ComponentType<{ className: string }>;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 p-6 transition-all"
    >
      {/* Subtle gradient mesh background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500" />
      </div>

      <div className="relative z-10 space-y-4">
        {/* Icon and title */}
        <div className="flex items-start justify-between">
          <Icon className="w-8 h-8 text-purple-400" />
        </div>

        <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors">
          {course.title}
        </h3>

        {/* Progress bar */}
        <div className="space-y-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
            className="relative h-2 bg-gray-700 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 1.5, delay: index * 0.1 + 0.5, ease: 'easeOut' }}
            />
          </motion.div>
          <p className="text-xs text-gray-400">
            {course.progress}% complete
          </p>
        </div>
      </div>
    </motion.article>
  );
}
