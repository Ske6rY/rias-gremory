import { ArrowUpRight } from 'lucide-react';
import { chapters } from './chapters.js';
import './SiteFooter.css';

export default function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="site-footer-main">
                <div>
                    <a href="#home" className="site-footer-brand">
                        Gremory<span>.</span>
                    </a>
                    <p>Uma homenagem à Princesa Carmesim.</p>
                </div>
                <nav aria-label="Capítulos no rodapé">
                    {chapters.map((chapter) => (
                        <a key={chapter.id} href={'#' + chapter.id}>
                            {chapter.label}
                        </a>
                    ))}
                </nav>
                <a className="site-footer-top" href="#home">
                    Voltar ao topo <ArrowUpRight size={16} />
                </a>
            </div>
            <div className="site-footer-bottom">
                <span>
                    Projeto de fã não oficial · High School DxD. Personagens e universo pertencem
                    aos respectivos titulares.
                </span>
                <span>Desenvolvido por ecrYyt com assistência do ChatGPT</span>
            </div>
        </footer>
    );
}
