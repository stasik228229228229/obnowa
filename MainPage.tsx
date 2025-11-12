import { useState } from 'react';

interface MainPageProps {
  onShowToast: (message: string) => void;
}

const initialIpList = [
  'mc.okoshkoproduction.fun',
  '107.161.154.161:25745',
  'ip107-161-154-161.joinserver.xyz:25745'
];

export function MainPage({ onShowToast }: MainPageProps) {
  const [ipList, setIpList] = useState(initialIpList);

  const handleIpCopy = (ip: string, index: number) => {
    if (ip === 'Скопировано!') return; 
    
    navigator.clipboard.writeText(ip);
    onShowToast('IP скопирован! Приятной игры!');
    
    
    new Audio('/click.mp3').play();
   
    
    const newIpList = [...initialIpList];
    newIpList[index] = 'Скопировано!';
    setIpList(newIpList);

    setTimeout(() => {
      setIpList(initialIpList);
    }, 2000);
  };

  return (
    <section id="main" className="tab-content active">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
        IP для подключения
      </h2>
      <div className="ip-list">
        {ipList.map((ip, index) => (
          <div 
            key={index}
            className={`ip-item ${ip === 'Скопировано!' ? 'copied' : ''}`}
            title="Нажмите, чтобы скопировать" 
            onClick={() => handleIpCopy(ip, index)}
          >
            {ip}
          </div>
        ))}
      </div>
      <div className="warning"><strong>Проблемы с подключением?</strong> Если не удается войти по одному из IP, попробуйте остальные. Если проблема сохраняется, используйте VPN.</div>
      <div className="info-card"><h3><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>Рекомендуемые моды</h3><p>Для более приятной игры используйте нашу сборку клиентских модов из <a href="https://t.me/tochkacraft" target="_blank" rel="noopener noreferrer">тгк-канала</a>. Она даёт доступ к голосовому чату, мини-карте и улучшает анимации.</p><p>Также мы рекомендуем скачать <strong>Litematica</strong> — мод для строительства по схемам и копирования построек.</p><p className="note">Подробные объяснения по установке и настройке вы найдёте в разделе «Гайды».</p></div>
    </section>
  );
}