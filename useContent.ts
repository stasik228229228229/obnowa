import { useState } from 'react';
import contentData from '../assets/content.json';

interface Rule {
    text: string;
    isForbidden: boolean;
}

interface Guide {
    title: string;
    steps: string[];
}

export function useContent() {
    const [rules] = useState<Rule[]>(contentData.rules);
    const [guides] = useState<Guide[]>(contentData.guides);

    return { rules, guides };
}