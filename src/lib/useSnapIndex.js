import { useEffect, useState } from 'react';

// Diz qual cartão de uma faixa de rolagem lateral está no centro.
// Usado nas faixas que a pessoa arrasta com o dedo no celular.
export function useSnapIndex(ref, enabled = true) {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        const el = ref.current;
        if (!el || !enabled) return;
        let frame = 0;
        const measure = () => {
            frame = 0;
            const items = Array.from(el.children);
            const center = el.scrollLeft + el.clientWidth / 2;
            let best = 0;
            let bestDist = Infinity;
            items.forEach((item, i) => {
                const mid = item.offsetLeft + item.offsetWidth / 2;
                const d = Math.abs(mid - center);
                if (d < bestDist) { bestDist = d; best = i; }
            });
            setIndex(best);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
        measure();
        el.addEventListener('scroll', onScroll, { passive: true });
        return () => { el.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); };
    }, [ref, enabled]);
    return index;
}

// Leva um cartão ao centro da faixa, sem mexer na rolagem da página.
export function centerItem(el, i, behavior = 'smooth') {
    const item = el?.children[i];
    if (!item) return;
    const left = item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2;
    el.scrollTo({ left, behavior });
}
