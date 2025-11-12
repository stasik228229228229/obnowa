export function WikiPage() {
    return (
        <section id="wiki" className="tab-content active">
            <h2><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>Вики сервера</h2>
            <p>Здесь будет собрана вся история, информация о ключевых постройках и событиях сервера. Раздел в разработке.</p>
            <div className="gallery">
                <div className="gallery-item"><img src="https://via.placeholder.com/400x250.png/111317/89b4fa?text=Скриншот+1" alt="Описание изображения 1" /><div className="gallery-caption">Спавн сервера</div></div>
                <div className="gallery-item"><img src="https://via.placeholder.com/400x250.png/111317/89b4fa?text=Скриншот+2" alt="Описание изображения 2" /><div className="gallery-caption">Город игроков</div></div>
            </div>
        </section>
    );
}