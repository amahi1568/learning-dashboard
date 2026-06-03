'use client';

export function LoadingSkeleton() {
  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar skeleton */}
      <div className="hidden lg:block w-72 bg-gray-900/95 border-r border-gray-800 p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-800 rounded animate-pulse" />
          ))}
        </div>
      </div>

      {/* Main content skeleton */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-12 space-y-6">
          {/* Hero tile skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2 bg-gray-900 rounded-2xl p-8 h-64 animate-pulse" />

            {/* Activity tile skeleton */}
            <div className="lg:col-span-2 bg-gray-900 rounded-2xl p-8 h-64 animate-pulse" />
          </div>

          {/* Course cards skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-900 rounded-2xl p-6 h-48 animate-pulse"
              />
            ))}
          </div>
        </div>
      </main>

      {/* Mobile bottom nav skeleton */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-gray-900/95 border-t border-gray-800 h-20" />
    </div>
  );
}
