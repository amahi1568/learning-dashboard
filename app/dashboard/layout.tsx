import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | Learning Hub',
  description: 'Track your learning progress',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
