import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { useSnapIndex, centerItem } from '@/lib/useSnapIndex';
import { EASE_OUT } from '@/lib/motion';

// No celular, um grupo de cartões vira uma faixa que se arrasta com o dedo.
// O cartão do centro fica inteiro e os vizinhos aparecem pela borda, menores e mais claros:
// isso mostra que há mais cartões ao lado e qual está em foco. Os pontos abaixo
// acompanham o arrasto e também levam ao cartão tocado.
// No computador, os mesmos cartões ficam em grade (gridClassName), sem mudança.
export default function SwipeRow({ items, renderItem, gridClassName, startAt = 0, label, ...listProps }) {
    const ref = useRef(null);
    const mobile = useMediaQuery('(max-width: 767px)');
    const reduce = useReducedMotion();
    const active = useSnapIndex(ref, mobile);

    // Começa no cartão escolhido (por exemplo, o plano em destaque), sem animar.
    useEffect(() => {
        if (mobile && startAt) centerItem(ref.current, startAt, 'instant');
    }, [mobile, startAt]);

    return (
        <div>
            <motion.ul
                ref={ref}
                aria-label={label}
                className={`no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:mx-0 md:overflow-visible md:px-0 md:pb-0 ${gridClassName}`}
                {...listProps}
            >
                {items.map((item, i) => {
                    const focus = !mobile || active === i;
                    return renderItem(item, i, {
                        className: 'w-[82%] shrink-0 snap-center md:w-auto',
                        inner: {
                            animate: mobile && !reduce ? { scale: focus ? 1 : 0.94, opacity: focus ? 1 : 0.55 } : { scale: 1, opacity: 1 },
                            transition: { duration: 0.35, ease: EASE_OUT },
                        },
                    });
                })}
            </motion.ul>

            {mobile && (
                <div className="mt-6 flex items-center justify-center gap-2">
                    {items.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={`Ir para o cartão ${i + 1}`}
                            aria-current={active === i ? 'true' : undefined}
                            onClick={() => centerItem(ref.current, i)}
                            className="flex h-6 items-center px-0.5"
                        >
                            <span
                                className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${active === i ? 'w-6 bg-spiritual-gold-deep' : 'w-1.5 bg-spiritual-dark/20'}`}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
