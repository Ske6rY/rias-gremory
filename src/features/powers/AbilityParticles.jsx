import { useMemo } from 'react';
import { particleRandom } from '../../shared/utils/particleRandom.js';

import './AbilityParticles.css';

export default function AbilityParticles({ power, count = 35 }) {
    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, index) => ({
            id: index,

            x: particleRandom(index, 1) * 100,

            y: particleRandom(index, 2) * 100,

            size: 1 + particleRandom(index, 3) * 4,

            duration: 4 + particleRandom(index, 4) * 8,

            delay: -particleRandom(index, 5) * 12,

            drift: (particleRandom(index, 6) - 0.5) * 150,

            opacity: 0.2 + particleRandom(index, 7) * 0.7,

            rotation: particleRandom(index, 8) * 360,

            radius: 60 + particleRandom(index, 9) * 180,
        }));
    }, [count]);

    return (
        <div
            className={`ability-particles particles-${power.id}`}

            style={{
                '--particle-color': power.color,
                '--particle-rgb': power.rgb,
            }}

            aria-hidden="true"
        >
            {particles.map((particle) => (
                <span
                    key={particle.id}

                    className="ability-particle"

                    style={{
                        '--x': `${particle.x}%`,

                        '--y': `${particle.y}%`,

                        '--size': `${particle.size}px`,

                        '--duration': `${particle.duration}s`,

                        '--delay': `${particle.delay}s`,

                        '--drift': `${particle.drift}px`,

                        '--opacity': particle.opacity,

                        '--rotation': `${particle.rotation}deg`,

                        '--radius': `${particle.radius}px`,
                    }}
                />
            ))}
        </div>
    );
}
