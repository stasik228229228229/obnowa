import { useState } from 'react';
import { useContent } from '../hooks/useContent';

export function GuidesPage() {
    const { guides } = useContent();
    const [openGuideIndex, setOpenGuideIndex] = useState<number | null>(null);

    const handleToggleGuide = (index: number) => {
        setOpenGuideIndex(openGuideIndex === index ? null : index);
    };

    return (
        <section id="guides" className="tab-content active">
            <h2><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>Гайды и руководства</h2>
            <div id="guides-container" className="accordion">
                {guides.map((guide, index) => (
                    <div key={index} className={`guide-item ${openGuideIndex === index ? 'active' : ''}`}>
                        <button 
                            className="guide-title" 
                            onClick={() => handleToggleGuide(index)}
                        >
                            {guide.title}
                        </button>
                        <div 
                            className="guide-content"
                            style={{ maxHeight: openGuideIndex === index ? '500px' : '0' }}
                        >
                            <ol className="guide-steps">
                                {guide.steps.map((step, stepIndex) => (
                                    <li key={stepIndex} dangerouslySetInnerHTML={{ __html: step }} />
                                ))}
                            </ol>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}