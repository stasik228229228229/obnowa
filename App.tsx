import React, { useEffect, useState, useRef, Suspense } from 'react';
import { Header } from './components/Header/Header';


const MainPage = React.lazy(() => import('./pages/MainPage').then(module => ({ default: module.MainPage })));
const RulesPage = React.lazy(() => import('./pages/RulesPage').then(module => ({ default: module.RulesPage })));
const WikiPage = React.lazy(() => import('./pages/WikiPage').then(module => ({ default: module.WikiPage })));
const GuidesPage = React.lazy(() => import('./pages/GuidesPage').then(module => ({ default: module.GuidesPage })));
const CreatorsPage = React.lazy(() => import('./pages/CreatorsPage').then(module => ({ default: module.CreatorsPage })));

type Tab = 'main' | 'rules' | 'wiki' | 'guides' | 'creators';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('main');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isCursorVisible, setIsCursorVisible] = useState(false);

  const showToast = (message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(''), 3000);
  };

  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    const handleMouseEnter = () => setIsCursorVisible(true);
    const handleMouseLeave = () => setIsCursorVisible(false);
    document.addEventListener('mousemove', handleMouseMove);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  
  useEffect(() => {
    const splashScreen = document.getElementById('splash-screen');
    
    document.body.classList.add('loaded');
    
    if (splashScreen) {
      splashScreen.classList.add('fade-out');
    }

    const savedTab = localStorage.getItem('lastTab') as Tab;
    if (savedTab) setActiveTab(savedTab);
  }, []);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    localStorage.setItem('lastTab', tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'main': return <MainPage onShowToast={showToast} />;
      case 'rules': return <RulesPage />;
      case 'wiki': return <WikiPage />;
      case 'guides': return <GuidesPage />;
      case 'creators': return <CreatorsPage />;
      default: return <MainPage onShowToast={showToast} />;
    }
  };

  return (
    <>
      <div className={`cursor-dot ${!isCursorVisible ? 'cursor-hidden' : ''}`} style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}></div>
      <div className={`cursor-outline ${!isCursorVisible ? 'cursor-hidden' : ''}`} style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}></div>
      <div className="background-glow"></div>

      <div className="container">
        <Header activeTab={activeTab} onTabChange={handleTabChange} />
        <main key={activeTab}>
          <Suspense fallback={<div className="spinner" style={{ margin: '40px auto' }}></div>}>
            {renderContent()}
          </Suspense>
        </main>
      </div>

      <div id="toast-notification" className={`toast ${toastMessage ? 'show' : ''}`}>{toastMessage}</div>
    </>
  );
}

export default App;