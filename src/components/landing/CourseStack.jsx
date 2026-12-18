import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Cursos no celular: um cartão grande por curso, com a foto inteira.
// Ao rolar, cada cartão para no topo e o seguinte desliza por cima, como páginas de um caderno
// se empilhando. O cartão que fica para trás encolhe e escurece um pouco, para o novo
// ganhar a atenção. Assim a pessoa vê um curso de cada vez, no tamanho da tela,
// em vez de uma lista de miniaturas paradas.
function StackCard({ course, i, total, progress, reduce }) {
    const cardRef = useRef(null);
    // A foto chega um pouco ampliada e assenta quando o cartão encosta no topo.
    const { scrollYProgress: arrive } = useScroll({ target: cardRef, offset: ['start end', 'start start'] });
    const imgScale = useTransform(arrive, [0, 1], reduce ? [1, 1] : [1.18, 1]);

    const start = i / total;
    const target = 1 - (total - 1 - i) * 0.05;
    const scale = useTransform(progress, [start, 1], reduce ? [1, 1] : [1, target]);
    const shade = useTransform(progress, [start, 1], reduce ? [0, 0] : [0, (total - 1 - i) * 0.12]);

    return (
        <div ref={cardRef} className="sticky h-[78svh]" style={{ top: `calc(5.5rem + ${i * 12}px)` }}>
            <motion.article
                style={{ scale }}
                className="relative h-[68svh] origin-top overflow-hidden rounded-[28px] bg-spiritual-sand/60 text-spiritual-paper shadow-[0_-10px_40px_-20px_rgba(18,18,18,0.35)]"
            >
                <motion.img
                    src={course.image}
                    alt=""
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    style={{ scale: imgScale }}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-spiritual-dark/90 via-spiritual-dark/35 to-transparent" />
                <motion.div aria-hidden="true" className="absolute inset-0 bg-spiritual-dark" style={{ opacity: shade }} />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                    <span className="text-sm tabular-nums text-spiritual-paper/80">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
                    <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-md">{course.status}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-[2.5rem] leading-[1.02]">{course.title}</h3>
                    <p className="mt-3 leading-relaxed text-spiritual-paper/75">{course.text}</p>
                    <p className="mt-4 text-sm font-medium text-spiritual-gold">{course.who} · {course.when}</p>
                </div>
            </motion.article>
        </div>
    );
}

export default function CourseStack({ courses }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    return (
        <div ref={ref} className="relative mt-12">
            {courses.map((c, i) => (
                <StackCard key={c.title} course={c} i={i} total={courses.length} progress={scrollYProgress} reduce={reduce} />
            ))}
        </div>
    );
}
