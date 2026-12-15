import React from 'react';

// Logo da Escola Manjedoura (esboço v2): um pergaminho aberto entre dois rolos
// forma a letra M. Duas cores: rolos em currentColor (claro ou escuro) + folha em dourado #C5B358.
export function EscolaIcon({ className = '', title = 'Escola Manjedoura' }) {
    return (
        <svg
            viewBox="18 4 184 192"
            className={className}
            role="img"
            aria-label={title}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M53 56 L110 120 L167 56 V144 H53 Z" fill="#C5B358" />
            <g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round">
                <rect x="32" y="45" width="16" height="110" rx="5" />
                <rect x="172" y="45" width="16" height="110" rx="5" />
                <path d="M40 22 V40 M40 160 V178 M180 22 V40 M180 160 V178" />
            </g>
            <g fill="currentColor">
                <circle cx="40" cy="18" r="9" />
                <circle cx="40" cy="182" r="9" />
                <circle cx="180" cy="18" r="9" />
                <circle cx="180" cy="182" r="9" />
            </g>
        </svg>
    );
}

export default function EscolaLogo({ className = '', iconClassName = 'h-10 w-auto', stacked = false }) {
    return (
        <div className={`flex ${stacked ? 'flex-col items-center gap-4' : 'items-center gap-3'} ${className}`}>
            <EscolaIcon className={iconClassName} />
            <div className={`flex flex-col leading-none ${stacked ? 'items-center' : ''}`}>
                <span className="font-brand font-extrabold tracking-[0.04em] text-[15px] sm:text-base">MANJEDOURA</span>
                <span className="font-brand font-semibold text-spiritual-gold tracking-[0.55em] text-[9px] mt-1">ESCOLA</span>
            </div>
        </div>
    );
}
