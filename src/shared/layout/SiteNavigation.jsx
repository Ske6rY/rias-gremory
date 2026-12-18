import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronUp } from 'lucide-react';
import './SiteNavigation.css';

import { chapters } from './chapters.js';

export default function SiteNavigation() {
    const [active, setActive] = useState('home');
    const [open, setOpen] = useState(false);
    const progress = useRef(null);
    useEffect(() => {
        let frame = 0;
        function update() {
            frame = 0;
            const y = window.scrollY + window.innerHeight * 0.35;
            const section = [...chapters].reverse().find((c) => {
                const el = document.getElementById(c.id);
                return el && el.getBoundingClientRect().top + window.scrollY <= y;
            });
            setActive(section?.id || 'home');
            const max = document.documentElement.scrollHeight - innerHeight;
            if (progress.current)
                progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
        }
        function schedule() {
            if (!frame) frame = requestAnimationFrame(update);
        }
        schedule();
        addEventListener('scroll', schedule, { passive: true });
        addEventListener('resize', schedule);
        return () => {
            removeEventListener('scroll', schedule);
            removeEventListener('resize', schedule);
            cancelAnimationFrame(frame);
        };
    }, []);
    useEffect(() => {
        if (!open) return;
        const close = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', close);
        return () => window.removeEventListener('keydown', close);
    }, [open]);
    return (
        <>
            <div className="site-progress" aria-hidden="true">
                <div ref={progress} />
            </div>
            <button
                type="button"
                className="site-menu-toggle"
                aria-expanded={open}
                aria-controls="chapter-navigation"
                aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                onClick={() => setOpen((value) => !value)}
            >
                {open ? <X size={21} /> : <Menu size={21} />}
            </button>
            <nav
                id="chapter-navigation"
                className={`site-navigation ${open ? 'is-open' : ''}`}
                aria-label="Navegação entre capítulos"
            >
                {chapters.map((chapter, index) => (
                    <a
                        key={chapter.id}
                        href={'#' + chapter.id}
                        onClick={() => setOpen(false)}
                        aria-current={active === chapter.id ? 'location' : undefined}
                    >
                        <span className="chapter-nav-index">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{chapter.label}</span>
                    </a>
                ))}
            </nav>
            {active !== 'home' && (
                <a className="site-back-top" href="#home" aria-label="Voltar ao início">
                    <ChevronUp size={20} />
                </a>
            )}
        </>
    );
}
