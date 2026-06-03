'use client';

import { motion } from 'framer-motion';
import { Course } from '@/app/types';
import { HeroTile } from './HeroTile';
import { ActivityTile } from './ActivityTile';
import { CourseCard } from './CourseCard';

interface DashboardClientProps {
  courses: Course[];
}

export function DashboardClient({ courses }: DashboardClientProps) {
  return (
    <main className="flex-1 overflow-auto pb-20 lg:pb-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="p-6 md:p-12 space-y-6"
      >
        {/* Hero and Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <HeroTile />
          <ActivityTile />
        </div>

        {/* Courses Grid */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6">Your Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </section>
      </motion.div>
    </main>
  );
}
