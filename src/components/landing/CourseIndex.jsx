import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { inViewOnce, riseItem } from '@/lib/motion';
import { scrollToSection } from '@/lib/scrollToSection';
import { useMediaQuery } from '@/lib/useMediaQuery';
import CourseStack from './CourseStack';

// Esboço: temas e preletores ainda em definição com o Filipe.
// Fotos do Unsplash (licença gratuita).
const courses = [
    {
        title: 'Paternidade',
        who: 'Pastor Robson',
        when: 'Curso anual',
        status: 'Em conversa',
        image: 'https://images.unsplash.com/photo-1482887972714-9d704c9a695f?auto=format&fit=crop&q=80&w=900',
        text: 'Curso em conversa com o pastor Robson sobre o papel do pai na família e na igreja.',
    },
    {
        title: 'Liderança Ministerial',
        who: 'Pastor Evandro',
        when: 'Curso anual',
        status: 'Em breve',
        image: 'https://images.unsplash.com/photo-1786290903165-a1a94c1e8bc3?auto=format&fit=crop&q=80&w=900',
        text: 'Tema a definir com o pastor Evandro.',
    },
    {
        title: 'Família e Casamento',
        who: 'Filipe Benedito',
        when: 'Curso anual',
        status: 'Em breve',
        image: 'https://images.unsplash.com/photo-1778184424400-a57ca4d91d4f?auto=format&fit=crop&q=80&w=900',
        text: 'Tema a definir com o Filipe, na linha do Encontro Manjedoura.',
    },
    {
        title: 'Mídia na Igreja',
        who: 'Nelson e Larissa',
        when: 'Poucas semanas',
        status: 'Em breve',
        image: 'https://images.unsplash.com/photo-1594394489098-74ac04c0fc2e?auto=format&fit=crop&q=80&w=900',
        text: 'Curso prático sobre transmissão, câmeras e redes da igreja.',
    },
];

function Photo({ src, className = '' }) {
    return (
        <div className={`bg-gradient-to-br from-spiritual-sand/60 to-spiritual-gold/20 ${className}`}>
            <img
                src={src}
                alt=""
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="h-full w-full object-cover"
            />
        </div>
    );
}

// Os cursos aparecem como o índice de um livro: uma linha para cada curso.
// No computador, ao passar o mouse numa linha, a foto daquele curso aparece e segue o cursor
// com uma mola suave (movimento decorativo, por isso com mola e não colado ao mouse).
// Abaixo de 1024 px, a lista dá lugar aos cartões empilhados (CourseStack).
export default function CourseIndex() {
    const listRef = useRef(null);
    const reduce = useReducedMotion();
    const finePointer = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const floating = finePointer && !reduce;
    // Abaixo de 1024 px (celular e tablet), os cursos viram cartões que se empilham na rolagem.
    const desktop = useMediaQuery('(min-width: 1024px)');

    const [hovered, setHovered] = useState(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { bounce: 0.15, duration: 0.5 });
    const y = useSpring(my, { bounce: 0.15, duration: 0.5 });

    // A foto fica à direita do cursor. Na primeira entrada ela aparece já no lugar, sem voar do canto.
    const place = (e, instant = false) => {
        if (!floating || !listRef.current) return;
        const r = listRef.current.getBoundingClientRect();
        const vx = e.clientX - r.left + 40;
        const vy = e.clientY - r.top - 170;
        mx.set(vx);
        my.set(vy);
        if (instant) { x.jump(vx); y.jump(vy); }
    };

    return (
        <section id="cursos" className="scroll-mt-20 py-28 md:py-36">
            <div className="mx-auto max-w-[1200px] px-6 md:px-10">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        <SectionLabel n="02">Cursos</SectionLabel>
                        <h2 className="mt-6 text-[clamp(2.5rem,5vw,4rem)] leading-[1.04]">
                            Cursos anuais com <em className="text-spiritual-gold-deep">quem vive o ministério</em>
                        </h2>
                    </div>
                    <div className="max-w-sm md:text-right">
                        <p className="leading-relaxed text-spiritual-dark/65">
                            Cada curso dura um ano, dividido em módulos. Quem faz mais de um ganha 10% de desconto em cada curso adicional.
                        </p>
                        <a
                            href="#planos"
                            onClick={(e) => { e.preventDefault(); scrollToSection('planos'); }}
                            className="group mt-4 inline-flex items-center gap-2 text-[15px] font-semibold"
                        >
                            Ver planos
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                        </a>
                    </div>
                </div>

                {!desktop && <CourseStack courses={courses} />}

                {desktop && <motion.ul
                    ref={listRef}
                    onMouseEnter={(e) => place(e, true)}
                    onMouseMove={(e) => place(e)}
                    onMouseLeave={() => setHovered(null)}
                    initial="hidden"
                    whileInView="show"
                    viewport={inViewOnce}
                    className="relative mt-16 border-t border-spiritual-dark/10"
                >
                    {courses.map((c, i) => (
                        <motion.li
                            key={c.title}
                            custom={i}
                            variants={riseItem}
                            onMouseEnter={() => setHovered(i)}
                            className="group border-b border-spiritual-dark/10"
                        >
                            <div className="grid grid-cols-[auto_1fr_auto] items-start gap-x-6 gap-y-3 py-8 md:grid-cols-[3rem_1fr_12rem_8rem] md:items-center md:py-10">
                                <span className="pt-2 text-sm tabular-nums text-spiritual-dark/40 md:pt-0">{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                    {/* O título anda um pouco para a direita na linha ativa: mostra qual curso está em foco. */}
                                    <h3 className={`text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight transition-[transform,color] duration-300 ease-out ${hovered === i ? 'translate-x-2 text-spiritual-gold-deep' : ''}`}>
                                        {c.title}
                                    </h3>
                                    <p className="mt-2 max-w-[34rem] leading-relaxed text-spiritual-dark/60">{c.text}</p>
                                </div>
                                <span className="col-start-2 text-sm text-spiritual-dark/70 md:col-start-auto">{c.who} · {c.when}</span>
                                <span className="col-start-2 justify-self-start rounded-full border border-spiritual-dark/15 px-3 py-1 text-xs font-medium text-spiritual-dark/70 md:col-start-auto md:justify-self-end">
                                    {c.status}
                                </span>
                            </div>
                        </motion.li>
                    ))}

                    {floating && (
                        <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute left-0 top-0 z-10 h-[340px] w-[272px] overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]"
                            style={{ x, y }}
                            animate={{ opacity: hovered === null ? 0 : 1, scale: hovered === null ? 0.96 : 1 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                        >
                            {/* As fotos trocam com um leve desfoque, para a troca parecer uma só imagem mudando. */}
                            {courses.map((c, i) => (
                                <motion.div
                                    key={c.title}
                                    className="absolute inset-0"
                                    initial={false}
                                    animate={{ opacity: hovered === i ? 1 : 0, filter: hovered === i ? 'blur(0px)' : 'blur(2px)' }}
                                    transition={{ duration: 0.25, ease: 'easeOut' }}
                                >
                                    <Photo src={c.image} className="h-full w-full" />
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </motion.ul>}
            </div>
        </section>
    );
}
