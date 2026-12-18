import './MagicCircle.css';

export default function MagicCircle() {
    const symbols = ['◇', '✦', '△', '+'];

    return (
        <svg
            className="magic-circle"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            {/* Anéis externos */}

            <g className="magic-outer">
                <circle cx="100" cy="100" r="94" />

                <circle cx="100" cy="100" r="88" strokeDasharray="2 5" />

                <circle cx="100" cy="100" r="75" />

                {/* Símbolos distribuídos pelo círculo */}

                {Array.from({ length: 16 }, (_, i) => {
                    const angle = (i * Math.PI * 2) / 16;

                    const x = 100 + 81 * Math.sin(angle);
                    const y = 100 - 81 * Math.cos(angle);

                    return (
                        <text
                            key={i}
                            x={x}
                            y={y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="magic-symbol"
                        >
                            {symbols[i % symbols.length]}
                        </text>
                    );
                })}
            </g>

            {/* Geometria interna */}

            <g className="magic-inner">
                <polygon points="100,27 163,136 37,136" />

                <polygon points="100,173 37,64 163,64" />

                <circle cx="100" cy="100" r="60" strokeDasharray="8 4" />

                <circle cx="100" cy="100" r="48" />
            </g>

            {/* Núcleo central */}

            <g className="magic-core">
                <path d="M100 65 L125 100 L100 135 L75 100 Z" />

                <path d="M100 76 L114 100 L100 124 L86 100 Z" className="magic-diamond" />

                <text x="100" y="108" textAnchor="middle" className="magic-letter">
                    G
                </text>
            </g>
        </svg>
    );
}
