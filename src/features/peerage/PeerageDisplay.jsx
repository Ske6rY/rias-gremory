import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ChessPiece from './ChessPiece.jsx';
import './PeerageDisplay.css';

gsap.registerPlugin(useGSAP);

export default function PeerageDisplay({ member }) {
    const panel = useRef(null);
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.fromTo(
                    '.peerage-profile-content',
                    { opacity: 0, y: 14 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.65,
                        ease: 'power3.out',
                        clearProps: 'opacity,transform',
                    }
                );
                gsap.fromTo(
                    '.peerage-profile-art',
                    { opacity: 0, scale: 0.95 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.75,
                        ease: 'power3.out',
                        clearProps: 'opacity,transform',
                    }
                );
            });
            return () => mm.revert();
        },
        { scope: panel, dependencies: [member.id], revertOnUpdate: true }
    );

    return (
        <article
            id="peerage-profile"
            className="peerage-profile"
            data-member={member.id}
            ref={panel}
            style={{ '--member-color': member.color, '--member-rgb': member.rgb }}
            aria-live="polite"
        >
            <div className="peerage-profile-art">
                <div className="peerage-profile-halo" aria-hidden="true" />
                {member.image ? (
                    <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
                ) : (
                    <ChessPiece member={member} />
                )}
            </div>
            <div className="peerage-profile-content">
                <div className="peerage-profile-role">
                    <ChessPiece member={member} /> {member.role} · {member.race}
                </div>
                <p className="peerage-profile-jp" lang="ja">
                    {member.japaneseName}
                </p>
                <h3>{member.name}</h3>
                <p className="peerage-profile-title">{member.title}</p>
                <p className="peerage-profile-description">{member.description}</p>
                <dl className="peerage-profile-details">
                    <div>
                        <dt>Habilidade principal</dt>
                        <dd>{member.ability}</dd>
                    </div>
                </dl>
                <div className="peerage-traits">
                    {member.traits.map((trait) => (
                        <span key={trait}>{trait}</span>
                    ))}
                </div>
            </div>
        </article>
    );
}
