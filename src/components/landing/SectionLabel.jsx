import React from 'react';

// Rótulo numerado das seções (01, 02...): ajuda a pessoa a saber onde está na página.
export default function SectionLabel({ n, children, tone = 'light' }) {
    const color = tone === 'dark' ? 'text-spiritual-gold' : 'text-spiritual-gold-deep';
    return (
        <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${color}`}>
            <span className="tabular-nums">{n}</span>
            <span className="h-px w-8 bg-spiritual-gold" aria-hidden="true" />
            {children}
        </p>
    );
}
