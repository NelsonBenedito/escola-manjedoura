// Sistema de movimento da Escola Manjedoura.
// Regra da casa: cada animação precisa de um motivo (orientar, explicar,
// dar retorno ao clique ou destacar a mensagem). Se não tem motivo, não anima.

// Curvas fortes de "ease-out" e "ease-in-out" (as do CSS padrão são fracas).
export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];

// Cada seção dispara a entrada uma vez, quando chega perto do centro da tela.
export const inViewOnce = { once: true, margin: '-100px' };

// Atrasos desiguais: os primeiros itens entram mais separados e os últimos
// chegam juntos, o que lê como um grupo e não como uma fila mecânica.
export const STAGGER = [0, 0.07, 0.12, 0.16, 0.19];
export const staggerDelay = (i) => STAGGER[Math.min(i, STAGGER.length - 1)];

// Entrada padrão de um item dentro de um grupo: sobe pouco e aparece.
export const riseItem = {
    hidden: { opacity: 0, y: 16 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: EASE_OUT, delay: staggerDelay(i) },
    }),
};
