import React from 'react';
import { motion } from 'framer-motion';

// Item do menu. Ao passar o mouse, o texto gira para fora e a versão dourada entra.
// O traço dourado embaixo marca a seção em que a pessoa está e desliza
// de um item para o outro conforme ela rola a página (orientação, não enfeite).
const spring = { type: "spring", bounce: 0.15, duration: 0.4 };

export default function RotationButton({ item, href, onClick, active = false }) {
    return (
        <motion.a
            href={href}
            onClick={onClick}
            aria-current={active ? 'true' : undefined}
            initial="initial"
            whileHover="hover"
            className="relative flex items-center justify-center cursor-pointer group px-4 py-2"
            style={{ transformPerspective: 1200 }}
        >
            <div className="relative flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
                <motion.div
                    className={`relative z-10 text-[11px] tracking-[0.2em] font-medium uppercase origin-right transition-colors duration-200 ${active ? 'text-spiritual-gold' : 'text-white'}`}
                    variants={{
                        initial: { rotate: 0, opacity: 1, y: 0 },
                        hover: { rotate: 25, opacity: 0, y: -5 }
                    }}
                    transition={spring}
                >
                    {item}
                </motion.div>

                <motion.div
                    className="absolute inset-x-[-12px] inset-y-[-6px] z-0 bg-white/10 rounded-full origin-right"
                    variants={{
                        initial: { rotate: -18, opacity: 0, scale: 0.9 },
                        hover: { rotate: 0, opacity: 1, scale: 1 }
                    }}
                    transition={spring}
                />

                <motion.div
                    className="absolute z-20 text-[11px] tracking-[0.2em] font-medium text-spiritual-gold uppercase origin-right"
                    variants={{
                        initial: { rotate: -35, opacity: 0, scale: 0.6 },
                        hover: { rotate: 0, opacity: 1, scale: 1 }
                    }}
                    transition={{ ...spring, delay: 0.025 }}
                >
                    {item}
                </motion.div>
            </div>

            {active && (
                <motion.span
                    layoutId="nav-secao-atual"
                    aria-hidden="true"
                    className="absolute left-4 right-4 -bottom-1 h-px bg-spiritual-gold"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                />
            )}
        </motion.a>
    );
}
