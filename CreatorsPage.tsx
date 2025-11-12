export function CreatorsPage() {
    return (
        <section id="creators" className="tab-content active">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                Создатели сервера
            </h2>
            <div className="creators-section">
                <h3>Администрация</h3>
                <div className="admin-list">
                    <div className="creator-item"><strong>Garry</strong> — @garryfriskov</div>
                    <div className="creator-item"><strong>Frog</strong> — @Ggdevbv</div>
                </div>
            </div>
            <div className="creators-section">
                <h3>Строители спавна</h3>
                <div className="builder-list">
                    <span className="builder-item">Наилёныш</span>
                    <span className="builder-item">Зевабрик</span>
                    <span className="builder-item">Гнидкинс</span>
                    <span className="builder-item">Toad</span>
                    <span className="builder-item">Frog</span>
                    <span className="builder-item">Garry</span>
                    <span className="builder-item">Тарканище</span>
                    <span className="builder-item">Мищ</span>
                </div>
            </div>
        </section>
    );
}