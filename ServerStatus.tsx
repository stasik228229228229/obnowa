import { useState, useEffect } from 'react';

interface MinecraftServerStatus {
    online: boolean;
    players: { online: number; max: number; list?: string[]; };
}

type Status = 'loading' | 'online' | 'offline' | 'error';

export function ServerStatus() {
    const [status, setStatus] = useState<Status>('loading');
    const [playerCount, setPlayerCount] = useState({ online: 0, max: 0 });
    const [playerList, setPlayerList] = useState<string[]>([]);
    const serverIp = 'mc.okoshkoproduction.fun';

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const response = await fetch(`https://api.mcsrvstat.us/2/${serverIp}`);
                if (!response.ok) throw new Error('Network response was not ok');
                const data: MinecraftServerStatus = await response.json();
                if (data.online) {
                    setStatus('online');
                    setPlayerCount({ online: data.players.online, max: data.players.max });
                    setPlayerList(data.players.list || []);
                } else {
                    setStatus('offline');
                }
            } catch (error) {
                console.error('Ошибка при получении статуса сервера:', error);
                setStatus('error');
            }
        };
        fetchStatus();
        const intervalId = setInterval(fetchStatus, 60000);
        return () => clearInterval(intervalId);
    }, []);

    const getStatusText = () => {
        switch (status) {
            case 'online': return `Онлайн: ${playerCount.online} / ${playerCount.max}`;
            case 'offline': return 'Сервер оффлайн';
            case 'error': return 'Ошибка статуса';
            default: return 'Загрузка...';
        }
    };

    return (
        <div id="server-status">
            <div className={`status-dot ${status}`}></div>
            <span className="status-text">{getStatusText()}</span>
            {status === 'online' && (
                <div className="player-list-tooltip">
                    <div id="player-list-container">
                        <h4>Игроки на сервере:</h4>
                        {playerCount.online > 0 && playerList.length > 0 ? (
                            playerList.map(player => <div key={player} className="player-item">{player}</div>)
                        ) : (
                            <div className="player-item">На сервере сейчас никого нет</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}