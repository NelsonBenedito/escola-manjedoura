import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import SectionLabel from './SectionLabel';

// Conteúdo do esboço, tirado da reunião de 14/12 com o Filipe.
const etapas = [
    { title: 'Cursos anuais', text: 'Cada curso dura um ano e é dividido em módulos, conduzidos por um pastor ou preletor.' },
    { title: 'Encontros quinzenais', text: 'A cada quinze dias a turma se reúne para conversar sobre o conteúdo e tirar dúvidas.' },
    { title: 'Supervisão', text: 'Reuniões de supervisão acompanham o crescimento de cada aluno no ministério.' },
    { title: 'E-books de apoio', text: 'Resumos de cerca de 20 páginas do material de cada preletor, para estudar e revisar.' },
];

// "Como funciona" é uma jornada em ordem. O título fica parado à esquerda enquanto
// as etapas passam à direita; uma linha dourada se enche conforme a rolagem
// e cada número acende quando a linha chega nele. O movimento explica a sequência.
export default function Journey() {
    const listRef = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 65%', 'end 55%'] });
    // Mola sem quique só para suavizar a rodinha do mouse; quem pede menos movimento vê a linha direta.
    const smooth = useSpring(scrollYProgress, { bounce: 0, duration: 0.3 });
    const fill = reduce ? scrollYProgress : smooth;

    const [reached, setReached] = useState(-1);
    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        const idx = Math.floor(v * etapas.length + 0.12);
        setReached(Math.min(etapas.length - 1, v <= 0 ? -1 : idx));
    });

    return (
        <section id="como-funciona" className="scroll-mt-20 py-28 md:py-36">
            <div className="mx-auto grid max-w-[1200px] gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
                <div className="self-start lg:sticky lg:top-32 lg:col-span-5">
                    <SectionLabel n="01">Como funciona</SectionLabel>
                    <h2 className="mt-6 text-[clamp(2.5rem,5vw,4rem)] leading-[1.04]">
                        Uma escola para <em className="text-spiritual-gold-deep">servir melhor</em>
                    </h2>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-spiritual-dark/65">
                        A Escola Manjedoura dá voz a pastores e preletores e junta cursos, encontros e acompanhamento num só lugar.
                    </p>
                </div>

                <ol ref={listRef} className="relative lg:col-span-7">
                    <span aria-hidden="true" className="absolute left-5 top-6 bottom-6 w-px bg-spiritual-dark/10" />
                    <motion.span
                        aria-hidden="true"
                        className="absolute left-5 top-6 bottom-6 w-px origin-top bg-spiritual-gold"
                        style={{ scaleY: fill }}
                    />
                    {etapas.map((e, i) => {
                        const on = i <= reached;
                        return (
                            <li key={e.title} className="relative flex gap-8 py-8 first:pt-0 last:pb-0">
                                <span
                                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm tabular-nums transition-colors duration-300 ${on
                                        ? 'border-spiritual-gold bg-spiritual-gold text-spiritual-dark'
                                        : 'border-spiritual-dark/15 bg-spiritual-paper text-spiritual-dark/45'}`}
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div className="pt-1.5">
                                    <h3 className={`text-[1.75rem] leading-tight transition-colors duration-300 ${on ? 'text-spiritual-dark' : 'text-spiritual-dark/45'}`}>{e.title}</h3>
                                    <p className="mt-3 max-w-[30rem] leading-relaxed text-spiritual-dark/65">{e.text}</p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
