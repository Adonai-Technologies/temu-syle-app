import { ReactNode } from 'react';
import BottomNav from './BottomNav';
import DesktopSidebar from './DesktopSidebar';

const AppLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background flex">
      <DesktopSidebar />
      <div className="flex-1 lg:ml-64">
        <main className="max-w-6xl mx-auto safe-bottom lg:pb-8">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
};

export default AppLayout;
