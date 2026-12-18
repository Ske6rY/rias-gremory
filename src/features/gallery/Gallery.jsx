import { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import useScrollReveal from '../../shared/hooks/useScrollReveal.js';
import hero from '../../assets/images/rias-hero.webp';
import portrait from '../../assets/images/rias-portrait.webp';
import { powers } from '../powers/powers.js';
import './Gallery.css';

const images = [
    { src: portrait, title: 'O retrato nobre', category: 'Retratos', color: '#d4ae68' },
    { src: hero, title: 'A Princesa Carmesim', category: 'Retratos', color: '#ff244c' },
    ...powers.map((power) => ({
        src: power.image,
        title: power.title,
        category: 'Habilidades',
        color: power.color,
    })),
];
const filters = ['Todas', 'Retratos', 'Habilidades'];

export default function Gallery() {
    const section = useRef(null);
    const dialog = useRef(null);
    const opener = useRef(null);
    const [filter, setFilter] = useState('Todas');
    const [selected, setSelected] = useState(null);
    const visible = images.filter((image) => filter === 'Todas' || image.category === filter);
    useScrollReveal(section);

    function openImage(index, event) {
        opener.current = event.currentTarget;
        setSelected(index);
    }
    function move(direction) {
        setSelected((index) => (index + direction + visible.length) % visible.length);
    }
    function close() {
        dialog.current?.close();
    }
    function onClose() {
        setSelected(null);
        opener.current?.focus();
    }
    const isOpen = selected !== null;
    useEffect(() => {
        if (!isOpen) return;
        const el = dialog.current;
        if (!el.open) el.showModal();
        const old = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = old;
        };
    }, [isOpen]);
    function onKey(e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            move(-1);
        }
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            move(1);
        }
    }
    const image = isOpen ? visible[selected] : null;
    return (
        <section id="gallery" className="gallery" ref={section}>
            <div className="gallery-inner">
                <header className="gallery-header">
                    <div>
                        <span className="gallery-eyebrow" data-reveal="up">
                            05 — Coleção de ilustrações
                        </span>
                        <h2 data-reveal="blur">
                            Galeria <span>Carmesim.</span>
                        </h2>
                    </div>
                    <p data-reveal="up">
                        Explore a coleção de ilustrações da Rias, do retrato aristocrático às
                        manifestações de suas habilidades.
                    </p>
                </header>
                <div className="gallery-filter" aria-label="Filtrar ilustrações">
                    {filters.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setFilter(item)}
                            aria-pressed={filter === item}
                        >
                            {item}
                        </button>
                    ))}
                </div>
                <div className="gallery-grid" key={filter}>
                    {visible.map((item, index) => (
                        <button
                            type="button"
                            className="gallery-tile"
                            key={item.title}
                            style={{ '--art-color': item.color, '--tile-index': index }}
                            onClick={(event) => openImage(index, event)}
                            aria-label={'Ampliar ' + item.title}
                        >
                            <div className="gallery-image">
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    loading="lazy"
                                    decoding="async"
                                />
                                <span className="gallery-expand">
                                    <Expand size={20} />
                                </span>
                            </div>
                            <div className="gallery-caption">
                                <span>{item.category}</span>
                                <strong>{item.title}</strong>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
            <dialog
                className="gallery-dialog"
                ref={dialog}
                onClose={onClose}
                onKeyDown={onKey}
                onClick={(event) => {
                    if (event.target === dialog.current) close();
                }}
                aria-label="Visualizador de ilustrações"
                data-lenis-prevent
            >
                {image && (
                    <div className="gallery-modal">
                        <div className="gallery-modal-top">
                            <span>
                                {selected + 1} / {visible.length}
                            </span>
                            <button
                                type="button"
                                onClick={close}
                                aria-label="Fechar ilustração"
                                autoFocus
                            >
                                <X size={23} />
                            </button>
                        </div>
                        <div className="gallery-modal-art">
                            <img src={image.src} alt={image.title} />
                        </div>
                        <div className="gallery-modal-bottom">
                            <button
                                type="button"
                                onClick={() => move(-1)}
                                aria-label="Ilustração anterior"
                            >
                                <ArrowLeft size={22} />
                            </button>
                            <div>
                                <span>{image.category}</span>
                                <strong>{image.title}</strong>
                            </div>
                            <button
                                type="button"
                                onClick={() => move(1)}
                                aria-label="Próxima ilustração"
                            >
                                <ArrowRight size={22} />
                            </button>
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    );
}
