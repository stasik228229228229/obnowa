import { useContent } from '../hooks/useContent';

export function RulesPage() {
    const { rules } = useContent();

    return (
        <section id="rules" className="tab-content active">
            <h2><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>Основные правила</h2>
            <div id="rules-container" className="rules-grid">
                {rules.map((rule, index) => (
                    <div 
                        key={index} 
                        className={`rule-card ${rule.isForbidden ? 'forbidden' : ''}`}
                        dangerouslySetInnerHTML={{ __html: rule.text }} 
                    />
                ))}
            </div>
        </section>
    );
}