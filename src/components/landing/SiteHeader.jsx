import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import EscolaLogo from '../EscolaLogo';
import { scrollToSection } from '@/lib/scrollToSection';
import { useActiveSection } from '@/lib/useActiveSection';
import { EASE_OUT, staggerDelay } from '@/lib/motion';

// Cabeçalho da página inicial. Não tem animação de entrada: precisa estar pronto para o clique.
// Ao rolar, vira uma camada translúcida (o conteúdo passa por baixo), e um traço dourado
// marca a seção em que a pessoa está, deslizando de um item para o outro.
export default function SiteHeader({ sections }) {
    const [scrolled, setScrolled] = useState(false);
    const active = useActiveSection(sections.map((s) => s.id));
    // Um fio dourado na base do cabeçalho mostra quanto da página já foi lido.
    // Ajuda no celular, onde a página é longa e não há barra de rolagem visível.
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { bounce: 0, duration: 0.3 });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const go = (e, id, delay = 0) => {
        e.preventDefault();
        scrollToSection(id, { delay });
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ease-out ${scrolled
                ? 'bg-spiritual-paper/75 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_0_rgba(18,18,18,0.08)]'
                : 'bg-transparent'}`}
        >
            <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 md:px-10">
                <a href="#topo" onClick={(e) => go(e, null)} aria-label="Escola Manjedoura, voltar ao topo">
                    <EscolaLogo iconClassName="h-8 w-auto" className="text-spiritual-dark" />
                </a>

                <nav className="hidden items-center gap-1 lg:flex" aria-label="Seções">
                    {sections.map((s) => (
                        <a
                            key={s.id}
                            href={`#${s.id}`}
                            onClick={(e) => go(e, s.id)}
                            aria-current={active === s.id ? 'true' : undefined}
                            className={`relative px-4 py-2 text-[15px] transition-colors duration-200 hover:text-spiritual-dark ${active === s.id ? 'text-spiritual-dark' : 'text-spiritual-dark/60'}`}
                        >
                            {s.label}
                            {active === s.id && (
                                <motion.span
                                    layoutId="secao-atual"
                                    aria-hidden="true"
                                    className="absolute inset-x-4 -bottom-0.5 h-px bg-spiritual-gold"
                                    transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                                />
                            )}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Link
                        to="/auth"
                        className="hidden rounded-full px-4 py-2 text-[15px] text-spiritual-dark/60 transition-colors duration-200 hover:text-spiritual-dark sm:inline-flex"
                    >
                        Portal do aluno
                    </Link>
                    <a
                        href="#lista-de-espera"
                        onClick={(e) => go(e, 'lista-de-espera')}
                        className="pressable hidden h-10 items-center rounded-full bg-spiritual-dark px-5 text-sm font-semibold text-spiritual-paper hover:bg-spiritual-dark/85 sm:inline-flex"
                    >
                        Lista de espera
                    </a>

                    <Sheet>
                        <SheetTrigger asChild>
                            <button
                                type="button"
                                aria-label="Abrir menu"
                                className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full text-spiritual-dark hover:bg-spiritual-dark/5 lg:hidden"
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                        </SheetTrigger>
                        <SheetContent side="right" className="flex flex-col justify-center gap-2 border-l-spiritual-dark/10 bg-spiritual-paper px-10 font-text text-spiritual-dark">
                            <SheetHeader className="sr-only">
                                <SheetTitle>Menu</SheetTitle>
                            </SheetHeader>
                            {[...sections, { id: 'lista-de-espera', label: 'Lista de espera' }].map((s, i) => (
                                <SheetClose asChild key={s.id}>
                                    <motion.a
                                        href={`#${s.id}`}
                                        onClick={(e) => go(e, s.id, 350)}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.12 + staggerDelay(i) }}
                                        className={`py-2 font-display text-4xl tracking-tight ${active === s.id ? 'text-spiritual-gold-deep italic' : ''}`}
                                    >
                                        {s.label}
                                    </motion.a>
                                </SheetClose>
                            ))}
                            <SheetClose asChild>
                                <Link to="/auth" className="mt-6 text-base text-spiritual-dark/60">Portal do aluno</Link>
                            </SheetClose>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
            <motion.span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-spiritual-gold transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
                style={{ scaleX: progress }}
            />
        </header>
    );
}
