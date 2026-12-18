import { useRef } from 'react';

// Componentes
import AbilitySymbol from './AbilitySymbol.jsx';
import AbilityParticles from './AbilityParticles.jsx';

// Hooks
import useAbilityParallax from './useAbilityParallax.js';

// Estilos
import './AbilityDisplay.css';

export default function AbilityDisplay({ power }) {
    const visualRef = useRef(null);

    const Icon = power.icon;

    /* ========================================
       ANIMAÇÕES INTERATIVAS
    ======================================== */

    useAbilityParallax(visualRef);

    return (
        <div
            className="ability-display"

            style={{
                '--power-color': power.color,
                '--power-rgb': power.rgb,
            }}
        >
            {/* =================================
                COMPOSIÇÃO VISUAL
            ================================= */}

            <div className="ability-visual" ref={visualRef}>
                {/* Iluminação ambiente */}

                <div className="ability-ambient" aria-hidden="true" />

                {/* Número decorativo */}

                <span className="ability-background-number" aria-hidden="true">
                    {power.number}
                </span>

                {/* =================================
                    SÍMBOLO MÁGICO
                ================================= */}

                <div className="ability-symbol-layer">
                    <AbilitySymbol power={power} />
                </div>

                {/* =================================
                    AURA DEMONÍACA
                ================================= */}

                <div className="ability-character-aura" aria-hidden="true" />

                {/* =================================
                    PERSONAGEM
                ================================= */}

                {/* Camada de transição cinematográfica */}

                <div className="ability-character">
                    {/* Camada de respiração */}

                    <div className="ability-character-idle">
                        {/* Imagem com parallax */}

                        <img
                            src={power.image}
                            alt={`Rias Gremory — ${power.name}`}
                            draggable={false}
                            decoding="async"
                        />
                    </div>
                </div>

                {/* =================================
                    PARTÍCULAS DA HABILIDADE
                ================================= */}

                <AbilityParticles power={power} count={35} />

                {/* =================================
                    ILUMINAÇÃO INFERIOR
                ================================= */}

                <div className="ability-ground-light" aria-hidden="true" />

                {/* =================================
                    IDENTIFICAÇÃO
                ================================= */}

                <div className="ability-visual-caption">
                    <span>Rias Gremory</span>

                    <small>{power.name}</small>
                </div>
            </div>

            {/* =================================
                INFORMAÇÕES DA HABILIDADE
            ================================= */}

            <div className="ability-information" aria-live="polite">
                <div className="ability-information-header">
                    <div className="ability-emblem">
                        <Icon size={28} strokeWidth={1.3} aria-hidden="true" />
                    </div>

                    <span className="ability-index">{power.number} / 04</span>
                </div>

                {/* Categoria */}

                <span className="ability-category">{power.category}</span>

                {/* Título */}

                <h3 className="ability-title">{power.title}</h3>

                <div className="ability-line" />

                {/* Descrição */}

                <p className="ability-description">{power.description}</p>

                {/* Frase de destaque */}

                <blockquote className="ability-quote">{power.quote}</blockquote>

                {/* Origem */}

                <div className="ability-origin">
                    <span>Origem</span>

                    <strong>{power.origin}</strong>
                </div>
            </div>
        </div>
    );
}
