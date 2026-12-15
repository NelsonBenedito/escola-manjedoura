import React from 'react';

// Logo da Escola Manjedoura (esboço): a manjedoura em linhas do Movimento
// vira um livro aberto, com a coroa do Encontro em dourado.
// Duas cores: linhas em currentColor (claro ou escuro) + dourado #C5B358.
export function EscolaIcon({ className = '', title = 'Escola Manjedoura' }) {
    return (
        <svg
            viewBox="10 4 220 164"
            className={className}
            role="img"
            aria-label={title}
            xmlns="http://www.w3.org/2000/svg"
        >
            <g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 58 Q70 44 120 64 Q170 44 218 58" />
                <path d="M120 64 V116" />
                <path d="M58 116 H182" />
                <path d="M22 58 L86 158" />
                <path d="M218 58 L154 158" />
                <path d="M52 158 L82 118" />
                <path d="M188 158 L158 118" />
            </g>
            <path d="M100 40 V18 L110 27 L120 12 L130 27 L140 18 V40 Z" fill="#C5B358" />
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
