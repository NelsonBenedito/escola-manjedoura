import { useEffect, useState } from 'react';

// Diz qual seção está no meio da tela agora, para o menu marcar onde a pessoa está.
export function useActiveSection(ids, enabled = true) {
    const [active, setActive] = useState(null);

    useEffect(() => {
        if (!enabled || typeof IntersectionObserver === 'undefined') return;
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
        if (!els.length) return;

        const visible = new Map();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
                    else visible.delete(e.target.id);
                });
                if (!visible.size) { setActive(null); return; }
                // Entre as que cruzam a faixa central, fica a mais acima.
                const [first] = [...visible.entries()].sort((a, b) => a[1] - b[1]);
                setActive(first[0]);
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [ids.join(','), enabled]);

    return active;
}
