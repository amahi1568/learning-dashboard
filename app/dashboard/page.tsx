import { Suspense } from 'react';
import { getCourses } from '@/app/lib/supabase/server';
import { DashboardClient } from '@/app/components/DashboardClient';
import { LoadingSkeleton } from '@/app/components/LoadingSkeleton';
import { Sidebar } from '@/app/components/Sidebar';

async function CourseContent() {
  try {
    const courses = await getCourses();
    return <DashboardClient courses={courses} />;
  } catch (error) {
    return (
      <main className="flex-1 flex items-center justify-center pb-20 lg:pb-6">
        <div className="text-center space-y-4">
          <p className="text-gray-400">Unable to load courses</p>
          <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
            Retry
          </button>
        </div>
      </main>
    );
  }
}

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />
      <div className="flex-1 lg:ml-72 min-h-screen flex flex-col">
        <Suspense fallback={<LoadingSkeleton />}>
          <CourseContent />
        </Suspense>
      </div>
    </div>
  );
}
