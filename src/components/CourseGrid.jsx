import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT, EASE_IN_OUT, inViewOnce, staggerDelay } from '@/lib/motion';
import { ArrowRight, Lock, Clock, Sparkles } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Esboço: temas e preletores ainda em definição com o Filipe.
// Fotos do Unsplash (licença gratuita): pai com o filho, pregação com a cruz ao fundo,
// casal de mãos dadas e câmera gravando o louvor.
const courses = [
    {
        id: 1,
        title: "Paternidade",
        category: "Pastor Robson",
        duration: "Curso anual",
        image: "https://images.unsplash.com/photo-1482887972714-9d704c9a695f?auto=format&fit=crop&q=80&w=1000",
        description: "Curso em conversa com o pastor Robson sobre o papel do pai na família e na igreja.",
        status: "Em conversa"
    },
    {
        id: 2,
        title: "Liderança Ministerial",
        category: "Pastor Evandro",
        duration: "Curso anual",
        image: "https://images.unsplash.com/photo-1786290903165-a1a94c1e8bc3?auto=format&fit=crop&q=80&w=1000",
        description: "Tema a definir com o pastor Evandro.",
        status: "Em breve"
    },
    {
        id: 3,
        title: "Família e Casamento",
        category: "Filipe Benedito",
        duration: "Curso anual",
        image: "https://images.unsplash.com/photo-1778184424400-a57ca4d91d4f?auto=format&fit=crop&q=80&w=1000",
        description: "Tema a definir com o Filipe, na linha do Encontro Manjedoura.",
        status: "Em breve"
    },
    {
        id: 4,
        title: "Mídia na Igreja",
        category: "Curso curto",
        duration: "Poucas semanas",
        image: "https://images.unsplash.com/photo-1594394489098-74ac04c0fc2e?auto=format&fit=crop&q=80&w=1000",
        description: "Curso prático sobre transmissão, câmeras e redes da igreja, com Nelson e Larissa.",
        status: "Em breve"
    }
];

// Cada curso "se abre" como uma cortina quando a seção chega na tela:
// a imagem é revelada de cima para baixo e o texto entra logo depois.
// No computador, os quatro da mesma linha chegam quase juntos (atrasos desiguais);
// no celular, cada um se abre quando chega na tela.
const reveal = (reduce) => ({
    hidden: reduce ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0% round 24px)' },
    show: (i) => ({
        ...(reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0% round 24px)' }),
        transition: { duration: reduce ? 0.4 : 0.9, ease: EASE_IN_OUT, delay: staggerDelay(i) },
    }),
});

const cardText = {
    hidden: { opacity: 0, y: 12 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT, delay: 0.45 + staggerDelay(i) } }),
};

function CourseCard({ course, index }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            variants={reveal(reduce)}
            custom={index}
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
            className="group relative h-[600px] cursor-pointer"
        >
            <Card className="h-full border-none overflow-hidden rounded-3xl bg-transparent">
                {/* Ao passar o mouse, a foto ganha cor e se aproxima um pouco: o curso "acende". */}
                <div className="absolute inset-0 z-0 scale-105 group-hover:scale-[1.09] transition-transform duration-700 ease-out motion-reduce:transition-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-spiritual-gold/20 via-background to-background" />
                    <img
                        src={course.image}
                        alt=""
                        loading="lazy"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        className="relative w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 transition-[filter,opacity] duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>

                <motion.div variants={cardText} custom={index} className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                    <div className="mb-6 flex items-center justify-between">
                        <Badge variant="secondary" className="text-[10px] uppercase tracking-[0.3em] font-bold px-3 py-1 bg-background/60 backdrop-blur-md border-spiritual-gold/20 text-spiritual-gold">
                            {course.category}
                        </Badge>
                        <div className="flex items-center gap-2 text-white/40">
                            <Lock className="w-3 h-3" />
                            <span className="text-[9px] uppercase tracking-widest font-bold">{course.status}</span>
                        </div>
                    </div>

                    <h3 className="text-3xl font-serif text-white mb-4 group-hover:text-spiritual-gold transition-colors duration-300">
                        {course.title}
                    </h3>

                    {/* Descrição: abre a altura e surge de baixo para cima ao passar o mouse.
                        Em telas sem mouse (celular), fica sempre visível. */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none">
                        <div className="overflow-hidden">
                            <p className="text-sm text-white/60 pb-8 max-w-[80%] line-clamp-3 opacity-0 translate-y-3 blur-[2px] group-hover:opacity-100 group-hover:translate-y-0 group-hover:blur-[0px] [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:blur-[0px] transition-[opacity,transform,filter] duration-500 ease-out group-hover:delay-75 motion-reduce:transition-none">
                                {course.description}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-6">
                        <div className="flex items-center gap-2 text-white/60">
                            <Clock className="w-4 h-4" />
                            <span className="text-[10px] uppercase tracking-widest">{course.duration}</span>
                        </div>
                        <Button
                            size="icon"
                            variant="secondary"
                            className="w-10 h-10 rounded-full group-hover:bg-primary"
                        >
                            <ArrowRight className="w-4 h-4 group-hover:text-primary-foreground group-hover:translate-x-0.5 transition-[color,transform] duration-200 ease-out" />
                        </Button>
                    </div>
                </motion.div>

                <div className="absolute inset-0 border border-white/5 group-hover:border-spiritual-gold/30 rounded-3xl transition-colors duration-300 pointer-events-none" />
            </Card>
        </motion.div>
    );
}

export default function CourseGrid() {
    return (
        <section id="cursos" className="py-32 px-8 overflow-hidden scroll-mt-24">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-8 h-[1px] bg-spiritual-gold"></span>
                            <span className="text-spiritual-gold uppercase tracking-[0.4em] text-[10px] font-bold">Cursos</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-serif leading-tight">
                            Cursos anuais com <br />
                            <span className="italic opacity-80">quem vive o ministério</span>
                        </h2>
                    </div>
                    <div className="flex flex-col gap-4 text-right">
                        <p className="text-white/40 text-sm max-w-sm ml-auto">
                            Cada curso dura um ano, dividido em módulos, e é conduzido por um pastor ou preletor. Quem faz mais de um curso ganha 10% de desconto em cada curso adicional.
                        </p>
                        <Button
                            asChild
                            variant="link"
                            className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-spiritual-gold hover:text-white transition-colors ml-auto group p-0 h-auto"
                        >
                            <a href="#planos">Ver planos <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200 ease-out" /></a>
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course, i) => (
                        <CourseCard key={course.id} course={course} index={i} />
                    ))}
                </div>

                {/* Visual anchor / decoration */}
                <div className="mt-32 flex items-center justify-center gap-12 opacity-20">
                    <Sparkles className="w-4 h-4 text-spiritual-gold" />
                    <div className="w-64 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"></div>
                    <Sparkles className="w-4 h-4 text-spiritual-gold" />
                </div>
            </div>
        </section>
    );
}
