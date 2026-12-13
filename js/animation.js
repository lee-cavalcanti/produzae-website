
/* PRODUZAÊ — ANIMAÇÕES E EFEITOS VISUAIS */

document.addEventListener("DOMContentLoaded", () => {
    inicializarAnimacoesDeEntrada();
});


/**
 * Configura as animações de entrada durante a rolagem.
 */
function inicializarAnimacoesDeEntrada() {
    const prefereMovimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Não aplica animações quando o usuário prefere movimento reduzido.
    if (prefereMovimentoReduzido) return;

    const elementosAnimados = document.querySelectorAll(
        [
            "[data-animacao]",
            ".hero-content",
            ".hero-visual",
            ".section-heading",
            ".about-content",
            ".service-card",
            ".project-card",
            ".culture-card",
            ".education-card"
        ].join(", ")
    );

    if (!elementosAnimados.length) return;

    // Compatibilidade com navegadores sem suporte à API.
    if (!("IntersectionObserver" in window)) {
        elementosAnimados.forEach((elemento) => {
            elemento.classList.add("animacao-visivel");
        });

        return;
    }

    const observador = new IntersectionObserver(
        (entradas, observadorAtual) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;

                entrada.target.classList.add("animacao-visivel");

                // Deixa de observar o elemento após a animação.
                observadorAtual.unobserve(entrada.target);
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    elementosAnimados.forEach((elemento, indice) => {
        // Cria um pequeno intervalo entre elementos consecutivos.
        const atraso = (indice % 5) * 80;

        elemento.style.setProperty(
            "--atraso-animacao",
            `${atraso}ms`
        );

        elemento.classList.add("animacao-pendente");

        observador.observe(elemento);
    });
}
