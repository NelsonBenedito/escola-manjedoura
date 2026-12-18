import React from 'react';

// Logo da Escola Manjedoura, desenhada pelo Nelson: o E forma um livro e o M forma o capelo de formatura.
// O símbolo é uma imagem usada como máscara, então assume a cor do texto (currentColor).
// Nome em Nunito: "ESCOLA" espaçado em cima e "MANJEDOURA" em negrito embaixo.
const SIMBOLO = '/marca/escola-simbolo-branco.png';
const PROPORCAO = 745 / 341;

export function EscolaIcon({ className = '', title = 'Escola Manjedoura' }) {
    const mask = {
        WebkitMaskImage: `url(${SIMBOLO})`,
        maskImage: `url(${SIMBOLO})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        aspectRatio: PROPORCAO,
    };
    return <span role="img" aria-label={title} className={`inline-block bg-current ${className}`} style={mask} />;
}

export default function EscolaLogo({ className = '', iconClassName = 'h-10', stacked = false }) {
    if (stacked) {
        return (
            <div className={`flex flex-col items-center ${className}`}>
                <EscolaIcon className={iconClassName} />
                <span className="font-brand font-normal tracking-[1.1em] pl-[1.1em] text-[11px] mt-5">ESCOLA</span>
                <span className="font-brand font-extrabold tracking-[0.04em] text-3xl leading-none mt-0.5">MANJEDOURA</span>
            </div>
        );
    }
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <EscolaIcon className={iconClassName} />
            <div className="flex flex-col leading-none">
                <span className="font-brand font-normal tracking-[0.62em] text-[8px] sm:text-[9px]">ESCOLA</span>
                <span className="font-brand font-extrabold tracking-[0.04em] text-[15px] sm:text-base -mt-px">MANJEDOURA</span>
            </div>
        </div>
    );
}
