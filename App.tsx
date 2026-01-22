
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import UIElementsView from './components/views/UIElementsView';
import FormElementsView from './components/views/FormElementsView';
import ChartsView from './components/views/ChartsView';
import TablesView from './components/views/TablesView';
import IconsView from './components/views/IconsView';
import UserPagesView from './components/views/UserPagesView';
import DocumentationView from './components/views/DocumentationView';
import { UserProvider } from './context/UserContext';
import { ThemeProvider } from './context/ThemeContext';

const AppContent: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [activeView, setActiveView] = useState('Dashboard');

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const renderActiveView = () => {
    switch (activeView) {
      case 'Dashboard':
        return <Dashboard />;
      case 'UI Elements':
        return <UIElementsView />;
      case 'Form elements':
        return <FormElementsView />;
      case 'Charts':
        return <ChartsView />;
      case 'Tables':
        return <TablesView />;
      case 'Icons':
        return <IconsView />;
      case 'User Pages':
        return <UserPagesView />;
      case 'Documentation':
        return <DocumentationView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden text-slate-800 dark:text-slate-200 transition-colors duration-300">
      {/* Mobile Backdrop */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        isMobile={isMobile} 
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          if (isMobile) setIsSidebarOpen(false);
        }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F4F5F7] dark:bg-slate-950 transition-colors duration-300">
        <Header onToggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;