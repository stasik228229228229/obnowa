import { useTheme } from '../../hooks/useTheme';
import { ServerStatus } from '../ServerStatus/ServerStatus';

type Tab = 'main' | 'rules' | 'wiki' | 'guides' | 'creators';

interface HeaderProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { toggleTheme } = useTheme();

  const tabs: { id: Tab; name: string }[] = [
    { id: 'main', name: 'Главное' },
    { id: 'rules', name: 'Правила' },
    { id: 'wiki', name: 'Вики' },
    { id: 'guides', name: 'Гайды' },
    { id: 'creators', name: 'О создателях' },
  ];

  return (
    <header>
      <div className="header-top">
        <div className="logo">TochkaCraft</div>
        <div className="header-controls">
          <ServerStatus />
          <button id="theme-switcher" title="Сменить тему" onClick={toggleTheme}>
            <svg className="icon-sun" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            <svg className="icon-moon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </button>
        </div>
      </div>
      <nav className="tab-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.name}
          </button>
        ))}
      </nav>
    </header>
  );
}