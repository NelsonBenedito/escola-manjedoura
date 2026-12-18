import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Princípio da Honra: a frase acende palavra por palavra conforme a rolagem,
// no ritmo de quem lê. Funciona igual no dedo e na rodinha do mouse,
// e quem rola para cima vê a frase apagar de novo. "honrar um Rei" acende em dourado.
const words = [
    ...'“Os reis não foram à manjedoura para ver um menino, mas para'.split(' ').map((w) => ({ w })),
    ...'honrar um Rei'.split(' ').map((w) => ({ w, gold: true })),
    ...'e testemunhar o propósito manifestado.”'.split(' ').map((w) => ({ w })),
];

function Word({ children, progress, range, gold, reduce }) {
    const opacity = useTransform(progress, range, reduce ? [1, 1] : [0.16, 1]);
    return (
        <motion.span style={{ opacity }} className={gold ? 'text-spiritual-gold' : undefined}>
            {children}
        </motion.span>
    );
}

export default function Principle() {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] });
    const line = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

    return (
        <section className="bg-spiritual-dark py-28 text-spiritual-paper md:py-40">
            <div className="mx-auto max-w-[960px] px-6 text-center md:px-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spiritual-gold">Princípio da Honra</p>
                <blockquote ref={ref} className="mt-10 font-display text-[clamp(2rem,4.4vw,3.5rem)] italic leading-[1.2] tracking-[-0.02em]">
                    {words.map((item, i) => {
                        const start = i / words.length;
                        const end = Math.min(1, start + 1.5 / words.length);
                        return (
                            <React.Fragment key={i}>
                                <Word progress={scrollYProgress} range={[start * 0.85, end * 0.85]} gold={item.gold} reduce={reduce}>
                                    {item.w}
                                </Word>{' '}
                            </React.Fragment>
                        );
                    })}
                </blockquote>
                <motion.span
                    aria-hidden="true"
                    className="mx-auto mt-12 block h-px w-24 origin-center bg-spiritual-gold/60"
                    style={{ scaleX: reduce ? 1 : line }}
                />
            </div>
        </section>
    );
}
