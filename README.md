# Learning Dashboard - Setup & Usage Guide

## 🚀 Quick Start

### 1. Environment Setup

Copy `.env.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your Supabase project details:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 2. Supabase Database Setup

1. Go to [Supabase](https://supabase.com) and create a new project
2. In the SQL Editor, run the setup script from `SUPABASE_SETUP.md`
3. This creates the `courses` table and seeds it with 5 sample courses

### 3. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` - you'll be redirected to `/dashboard`

## 📁 Project Structure

```
app/
├── dashboard/
│   ├── page.tsx           # Server component that fetches courses
│   └── layout.tsx         # Dashboard layout
├── components/
│   ├── Sidebar.tsx        # Navigation with animations
│   ├── HeroTile.tsx       # Welcome section with streak counter
│   ├── CourseCard.tsx     # Individual course display with progress
│   ├── ActivityTile.tsx   # 30-day activity grid
│   ├── DashboardClient.tsx # Client component for animations
│   └── LoadingSkeleton.tsx # Loading state UI
├── lib/
│   └── supabase/
│       ├── client.ts      # Client-side Supabase instance
│       └── server.ts      # Server-side Supabase & fetch functions
├── types/
│   └── index.ts           # TypeScript interfaces
├── layout.tsx             # Root layout
├── page.tsx               # Redirect to /dashboard
└── globals.css            # Global styles
```

## 🎨 Design System

- **Theme**: Dark mode only (black bg, gray-800/900 for surfaces)
- **Colors**: Purple/Pink gradients for accents
- **Responsive**: Mobile-first, responsive grid layouts
- **Icons**: All icons from `lucide-react`

## ⚡ Animations (Framer Motion)

- **Cards**: Stagger fade + translateY on page load
- **Hover**: Scale 1.02 with spring physics (stiffness: 300, damping: 20)
- **Progress Bars**: Animate from 0% to actual value
- **Sidebar**: Collapsible with smooth width transition
- **Activity**: Subtle fade-in for each day square

## 📱 Responsive Breakpoints

- **Desktop (1024px+)**: Sidebar visible, 3-column course grid
- **Tablet (768-1024px)**: Sidebar icons only, 2-column grid
- **Mobile (<768px)**: Bottom navigation, 1-column grid

## 🔄 Data Flow

1. User navigates to `/dashboard`
2. `dashboard/page.tsx` (Server Component) calls `getCourses()` from Supabase
3. Loading skeleton shown while fetching
4. `DashboardClient.tsx` receives courses and renders with animations
5. Error handling: Shows "Unable to load" with retry button

## 🛠️ Key Technologies

- **Next.js 16**: App Router with Server Components
- **TypeScript**: Type-safe development
- **Supabase**: PostgreSQL database & auth
- **Framer Motion**: Smooth animations & interactions
- **Tailwind CSS v4**: Utility-first styling
- **Lucide React**: Beautiful icon library

## 📦 Dependencies

```json
{
  "@supabase/ssr": "^0.10.3",
  "@supabase/supabase-js": "^2.107.0",
  "framer-motion": "^12.40.0",
  "lucide-react": "^1.17.0",
  "next": "16.2.7",
  "react": "19.2.4",
  "react-dom": "19.2.4"
}
```

## 🎯 Features

✅ Server-side data fetching with Supabase  
✅ Animated dashboard with Framer Motion  
✅ Responsive sidebar (desktop/mobile)  
✅ Progress tracking for courses  
✅ Activity heatmap (30-day grid)  
✅ Streak counter with animations  
✅ Loading states with skeleton UI  
✅ Error handling with retry  
✅ Dark theme throughout  
✅ Icon rendering from Lucide React  

## 🚦 Build & Deploy

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📝 Customization

### Add New Courses
1. Open Supabase SQL Editor
2. Insert new rows in `courses` table:
```sql
INSERT INTO courses (title, progress, icon_name) VALUES
  ('New Course', 50, 'BookOpen');
```

### Change Icons
Icon names must match Lucide React exports (e.g., `BookOpen`, `Code2`, `Rocket`)  
See all available icons: https://lucide.dev

### Update Colors
Edit gradient colors in component files:
- Purple/Pink gradient: `from-purple-500 to-pink-500`
- Background: `bg-black`, `bg-gray-900`

## 🐛 Troubleshooting

**Error: "Missing Supabase environment variables"**
- Ensure `.env.local` exists with valid Supabase credentials
- Restart dev server after env changes

**Courses not loading?**
- Check Supabase URL and key are correct
- Verify `courses` table exists in database
- Check browser console for errors

**Icons not showing?**
- Icon name must match Lucide React exports exactly
- Verify Lucide React package is installed: `npm list lucide-react`

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Framer Motion](https://www.framer.com/motion)
- [Lucide Icons](https://lucide.dev)
- [Tailwind CSS](https://tailwindcss.com)
