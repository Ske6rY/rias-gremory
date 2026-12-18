import { useRef } from 'react';
import useTilt from '../../shared/hooks/useTilt.js';
import ChessPiece from './ChessPiece.jsx';
import './PeerageCard.css';

export default function PeerageCard({ member, selected, onSelect, index }) {
    const cardRef = useRef(null);
    useTilt(cardRef, 6);
    return (
        <div ref={cardRef} className="peerage-card-wrap" data-reveal="up" data-delay={index * 0.06}>
            <button
                type="button"
                data-tilt
                className={`peerage-card ${selected ? 'is-selected' : ''}`}
                style={{ '--member-color': member.color, '--member-rgb': member.rgb }}
                onClick={() => onSelect(member.id)}
                aria-pressed={selected}
                aria-controls="peerage-profile"
            >
                <span className="peerage-card-role">
                    <ChessPiece member={member} /> {member.role}
                </span>
                <span className="peerage-card-art">
                    {member.image ? (
                        <img src={member.image} alt="" loading="lazy" decoding="async" />
                    ) : (
                        <ChessPiece member={member} />
                    )}
                </span>
                <span className="peerage-card-info">
                    <strong>{member.name}</strong>
                    <small>{member.title}</small>
                </span>
            </button>
        </div>
    );
}
