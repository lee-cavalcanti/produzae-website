
/* PRODUZAÊ — INTERAÇÕES E NAVEGAÇÃO */

document.addEventListener("DOMContentLoaded", () => {
    inicializarMenuMobile();
});


/**
 * Inicializa o menu de navegação para dispositivos móveis.
 */
function inicializarMenuMobile() {
    const botaoMenu = document.querySelector(".menu-toggle");
    const navegacao = document.querySelector(".navigation");

    // Interrompe a execução caso os elementos não existam.
    if (!botaoMenu || !navegacao) return;

    const linksNavegacao = navegacao.querySelectorAll("a");
    const breakpointMobile = window.matchMedia("(max-width: 700px)");

    /**
     * Atualiza o estado visual e acessível do menu.
     */
    function definirEstadoMenu(aberto) {
        botaoMenu.setAttribute("aria-expanded", String(aberto));
        botaoMenu.setAttribute(
            "aria-label",
            aberto ? "Fechar menu de navegação" : "Abrir menu de navegação"
        );

        navegacao.classList.toggle("is-open", aberto);
        document.body.classList.toggle("menu-aberto", aberto);
    }

    /**
     * Alterna a abertura do menu.
     */
    function alternarMenu() {
        const menuAberto =
            botaoMenu.getAttribute("aria-expanded") === "true";

        definirEstadoMenu(!menuAberto);
    }

    /**
     * Fecha o menu e devolve o foco ao botão.
     */
    function fecharMenu(devolverFoco = false) {
        definirEstadoMenu(false);

        if (devolverFoco) {
            botaoMenu.focus();
        }
    }

    // Clique no botão de navegação.
    botaoMenu.addEventListener("click", alternarMenu);

    // Fecha o menu após selecionar uma seção.
    linksNavegacao.forEach((link) => {
        link.addEventListener("click", () => {
            if (breakpointMobile.matches) {
                fecharMenu();
            }
        });
    });

    // Fecha o menu ao clicar fora da navegação.
    document.addEventListener("click", (evento) => {
        const menuAberto =
            botaoMenu.getAttribute("aria-expanded") === "true";

        if (!menuAberto) return;

        const clicouNoMenu = navegacao.contains(evento.target);
        const clicouNoBotao = botaoMenu.contains(evento.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            fecharMenu();
        }
    });

    // Fecha o menu ao pressionar Escape.
    document.addEventListener("keydown", (evento) => {
        const menuAberto =
            botaoMenu.getAttribute("aria-expanded") === "true";

        if (evento.key === "Escape" && menuAberto) {
            fecharMenu(true);
        }
    });

    // Garante que o menu seja fechado ao retornar ao desktop.
    breakpointMobile.addEventListener("change", (evento) => {
        if (!evento.matches) {
            fecharMenu();
        }
    });

    // Estado inicial.
    definirEstadoMenu(false);
}
