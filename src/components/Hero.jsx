import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { EASE_OUT, EASE_IN_OUT } from '@/lib/motion';

// Abertura da página, coreografada para acontecer uma vez por visita.
// Papéis: o título é o protagonista (sobe linha por linha, de dentro de uma máscara);
// selo, texto e botões apoiam (entram depois, com atrasos desiguais);
// os enfeites laterais só aparecem, sem se mover. Nada bloqueia o clique.
const T = {
    scene: 0,      // a foto de fundo assenta
    eyebrow: 0.1,  // selo "Matrículas em breve"
    line1: 0.2,    // "Formação para"
    line2: 0.32,   // "quem serve"
    body: 0.62,
    ctas: 0.74,
    underline: 1.05, // o traço dourado sublinha a missão
    decor: 1.1,
};

function MaskedLine({ children, delay, className = '' }) {
    return (
        <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <motion.span
                className={`block ${className}`}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ y: { duration: 0.9, ease: EASE_OUT, delay }, opacity: { duration: 0.5, delay } }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function Hero() {
    const ref = useRef(null);
    const reduce = useReducedMotion();

    // Ao rolar, a foto desce mais devagar que o texto: dá profundidade
    // e marca a passagem da abertura para o conteúdo.
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 0]);

    return (
        <section ref={ref} className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden px-8">
            {/* Fundo: a cena se abre uma vez (sai de um leve zoom e assenta) e depois fica parada. */}
            <motion.div className="absolute inset-x-0 -top-[10%] h-[120%] z-0" style={{ y: photoY }}>
                <motion.img
                    src="/ManjedouraImagem.jpg"
                    alt="Escola Manjedoura"
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ opacity: { duration: 1, ease: EASE_OUT }, scale: { duration: 1.8, ease: EASE_OUT, delay: T.scene } }}
                />
            </motion.div>
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background/40 to-background"></div>
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(18,18,18,0.8)_100%)]"></div>

            <motion.div className="container relative z-10 flex flex-col items-center" style={{ opacity: contentOpacity }}>
                <div className="flex flex-col items-center text-center max-w-6xl">
                    <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT, delay: T.eyebrow }}
                        className="text-spiritual-gold uppercase tracking-[0.6em] text-[10px] sm:text-xs mb-10 font-bold"
                    >
                        Escola Manjedoura • Matrículas em breve
                    </motion.span>

                    <h1 className="text-6xl sm:text-7xl lg:text-9xl mb-12 leading-[1.1] flex flex-col items-center">
                        <MaskedLine delay={T.line1} className="opacity-90">Formação para</MaskedLine>
                        <span className="relative">
                            <MaskedLine delay={T.line2} className="italic font-serif text-spiritual-gold">quem serve</MaskedLine>
                            {/* Traço dourado que sublinha a missão da escola, desenhado da esquerda para a direita. */}
                            <motion.span
                                aria-hidden="true"
                                className="absolute left-[4%] right-[4%] bottom-[0.02em] h-[2px] bg-spiritual-gold/70 origin-left rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.9, ease: EASE_IN_OUT, delay: T.underline }}
                            />
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 0.7, y: 0 }}
                        transition={{ duration: 0.7, ease: EASE_OUT, delay: T.body }}
                        className="text-base sm:text-lg max-w-2xl font-light leading-relaxed tracking-wide mb-16"
                    >
                        Uma plataforma de apoio ministerial com cursos anuais ministrados por pastores e preletores, encontros quinzenais e supervisão para você crescer no seu chamado.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT, delay: T.ctas }}
                        className="flex flex-col sm:flex-row gap-6 items-center"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="px-12 py-7 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] duration-200"
                        >
                            <a href="#planos">Quero me matricular</a>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="px-12 py-7 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold backdrop-blur-sm border-white/10 hover:border-spiritual-gold/50 duration-200"
                        >
                            <a href="#cursos">Ver os cursos</a>
                        </Button>
                    </motion.div>
                </div>
            </motion.div>

            {/* Enfeites: só aparecem, sem movimento, para não disputar atenção com o título. */}
            <motion.div
                className="absolute left-10 bottom-20 hidden xl:block vertical-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: T.decor }}
            >
                <span className="text-spiritual-white/10 text-9xl font-serif tracking-tighter select-none">ESCOLA</span>
            </motion.div>

            <motion.div
                className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block space-y-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: T.decor + 0.1 }}
            >
                {[1, 2, 3].map(i => (
                    <div key={i} className={`w-[1px] h-20 bg-gradient-to-b from-transparent via-white/20 to-transparent ${i === 1 ? 'opacity-100' : 'opacity-20'}`}></div>
                ))}
            </motion.div>
        </section>
    );
}
