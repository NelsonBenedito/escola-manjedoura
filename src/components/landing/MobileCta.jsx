import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { scrollToSection } from '@/lib/scrollToSection';

// No celular o botão "Lista de espera" do cabeçalho não cabe. Depois que a pessoa passa da
// abertura, ele sobe pela base da tela, ao alcance do polegar, e sai quando a própria
// seção da lista aparece (ali ele seria repetido).
export default function MobileCta() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        let pastHero = false;
        let atList = false;
        const update = () => setShow(pastHero && !atList);

        const onScroll = () => {
            pastHero = window.scrollY > window.innerHeight * 0.75;
            update();
        };
        const list = document.getElementById('lista-de-espera');
        const io = list && new IntersectionObserver(([entry]) => { atList = entry.isIntersecting; update(); }, { threshold: 0.15 });
        if (io) io.observe(list);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => { window.removeEventListener('scroll', onScroll); io?.disconnect(); };
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed inset-x-4 z-40 sm:hidden"
                    style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
                    initial={{ y: '140%' }}
                    animate={{ y: 0, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] } }}
                    exit={{ y: '140%', transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
                >
                    <a
                        href="#lista-de-espera"
                        onClick={(e) => { e.preventDefault(); scrollToSection('lista-de-espera'); }}
                        className="pressable flex h-14 items-center justify-between rounded-full bg-spiritual-dark pl-6 pr-2 text-[15px] font-semibold text-spiritual-paper shadow-[0_18px_40px_-12px_rgba(18,18,18,0.45)]"
                    >
                        Entrar na lista de espera
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-spiritual-gold text-spiritual-dark">
                            <ArrowRight className="h-4 w-4" />
                        </span>
                    </a>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
