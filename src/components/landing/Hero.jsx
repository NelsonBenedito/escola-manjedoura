import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE_OUT, EASE_IN_OUT } from '@/lib/motion';
import { scrollToSection } from '@/lib/scrollToSection';

// Abertura, coreografada para acontecer uma vez por visita.
// Protagonista: o título, que sobe linha por linha de dentro de uma máscara.
// Apoio: selo, texto e botões, com atrasos desiguais. A foto da manjedoura se revela
// de baixo para cima, como uma cortina. Nada disso bloqueia o clique.
const T = {
    chip: 0.05,
    line1: 0.15,
    line2: 0.27,
    photo: 0.2,
    body: 0.55,
    ctas: 0.68,
    underline: 1.0,
    caption: 1.15,
};

function MaskedLine({ children, delay }) {
    return (
        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span
                className="block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ y: { duration: 0.9, ease: EASE_OUT, delay }, opacity: { duration: 0.4, delay } }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function Hero() {
    const ref = useRef(null);
    const reduce = useReducedMotion();

    // Paralaxe só dentro da moldura: a foto desliza devagar enquanto a página sobe,
    // o que dá profundidade sem mexer no layout.
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '10%']);

    return (
        <section id="topo" ref={ref} className="relative pt-28 md:pt-36 pb-20 md:pb-28">
            <div className="mx-auto grid max-w-[1200px] items-end gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-7 lg:pb-6">
                    <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT, delay: T.chip }}
                        className="inline-flex items-center gap-2 rounded-full border border-spiritual-dark/10 bg-white/50 px-3.5 py-1.5 text-[13px] font-medium text-spiritual-dark/70"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-spiritual-gold" aria-hidden="true" />
                        Matrículas em breve
                    </motion.p>

                    <h1 className="mt-8 text-[clamp(3.25rem,8vw,7rem)] leading-[0.98] text-spiritual-dark">
                        <MaskedLine delay={T.line1}>Formação</MaskedLine>
                        <MaskedLine delay={T.line2}>
                            para{' '}
                            <span className="relative inline-block italic text-spiritual-gold-deep">
                                quem serve
                                {/* Traço dourado que sublinha a missão da escola. */}
                                <motion.span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-[0.06em] h-[0.06em] origin-left rounded-full bg-spiritual-gold"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.9, ease: EASE_IN_OUT, delay: T.underline }}
                                />
                            </span>
                        </MaskedLine>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: EASE_OUT, delay: T.body }}
                        className="mt-8 max-w-[34rem] text-lg leading-relaxed text-spiritual-dark/65"
                    >
                        Uma plataforma de apoio ministerial com cursos anuais ministrados por pastores e preletores, encontros quinzenais e supervisão para você crescer no seu chamado.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT, delay: T.ctas }}
                        className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
                    >
                        <a
                            href="#lista-de-espera"
                            onClick={(e) => { e.preventDefault(); scrollToSection('lista-de-espera'); }}
                            className="pressable inline-flex h-13 items-center rounded-full bg-spiritual-dark px-7 py-4 text-[15px] font-semibold text-spiritual-paper hover:bg-spiritual-dark/85"
                        >
                            Entrar na lista de espera
                        </a>
                        <a
                            href="#cursos"
                            onClick={(e) => { e.preventDefault(); scrollToSection('cursos'); }}
                            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-spiritual-dark"
                        >
                            Ver os cursos
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                        </a>
                    </motion.div>
                </div>

                <div className="lg:col-span-5">
                    <motion.figure
                        className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-spiritual-sand/40"
                        initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0% round 28px)' }}
                        animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
                        transition={{ duration: reduce ? 0.4 : 1.1, ease: EASE_IN_OUT, delay: T.photo }}
                    >
                        <motion.img
                            src="/ManjedouraImagem.jpg"
                            alt="Uma manjedoura de madeira sobre um tapete claro, num caminho de pedras ao lado do gramado"
                            className="h-full w-full scale-[1.15] object-cover"
                            style={{ y: photoY }}
                        />
                        {/* Legenda em material translúcido: surge como vidro (desfoque + escala), não só com opacidade. */}
                        <motion.figcaption
                            initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 0.6, ease: EASE_OUT, delay: T.caption }}
                            className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/40 bg-white/55 px-5 py-4 backdrop-blur-xl backdrop-saturate-150 sm:right-auto"
                        >
                            <span className="block text-[13px] font-semibold text-spiritual-dark">Uma escola do Movimento Manjedoura</span>
                            <span className="block text-[13px] text-spiritual-dark/60">Cursos anuais, encontros e supervisão</span>
                        </motion.figcaption>
                    </motion.figure>
                </div>
            </div>
        </section>
    );
}
