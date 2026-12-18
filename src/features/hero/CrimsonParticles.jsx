import { useMemo } from 'react';
import { particleRandom } from '../../shared/utils/particleRandom.js';

import './CrimsonParticles.css';

export default function CrimsonParticles({ count = 45 }) {
    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, index) => ({
            id: index,

            size: particleRandom(index, 1) * 3 + 1,

            position: particleRandom(index, 2) * 100,

            duration: particleRandom(index, 3) * 10 + 8,

            delay: particleRandom(index, 4) * -18,

            drift: particleRandom(index, 5) * 120 - 60,

            opacity: particleRandom(index, 6) * 0.6 + 0.15,

            blur: particleRandom(index, 7) * 1.5,
        }));
    }, [count]);

    return (
        <div className="hero-particles" aria-hidden="true">
            {particles.map((particle) => (
                <span
                    key={particle.id}

                    className="crimson-particle"

                    style={{
                        '--size': `${particle.size}px`,

                        '--position': `${particle.position}%`,

                        '--duration': `${particle.duration}s`,

                        '--delay': `${particle.delay}s`,

                        '--drift': `${particle.drift}px`,

                        '--opacity': particle.opacity,

                        '--blur': `${particle.blur}px`,
                    }}
                />
            ))}
        </div>
    );
}
