import { useEffect, useState } from 'react';

export default function useSectionVisibility(container) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const section = container.current;

        if (!section) return;

        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },

            {
                threshold: 0,
                rootMargin: '150px',
            }
        );

        observer.observe(section);

        return () => {
            observer.disconnect();
        };
    }, [container]);

    return isVisible;
}
