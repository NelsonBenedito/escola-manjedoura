// Rola a página com suavidade até a seção com o id dado (ou até o topo, sem id).
// Respeita quem pediu menos animação no sistema (prefers-reduced-motion).
export function scrollToSection(id, { delay = 0 } = {}) {
    const run = () => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const behavior = reduce ? 'auto' : 'smooth';
        if (!id) {
            window.scrollTo({ top: 0, behavior });
            window.history.replaceState(null, '', window.location.pathname);
            return;
        }
        const el = document.getElementById(id);
        if (!el) return false;
        el.scrollIntoView({ behavior, block: 'start' });
        window.history.replaceState(null, '', `#${id}`);
        return true;
    };
    if (delay > 0) setTimeout(run, delay);
    else return run();
}
