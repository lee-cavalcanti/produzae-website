
/* ==========================================
   PRODUZAÊ — FUNCIONALIDADES GERAIS
   Arquivo: js/main.js
   ========================================== */


/* 01. INICIALIZAÇÃO */

document.addEventListener("DOMContentLoaded", () => {

    inicializarAnoAtual();
    inicializarLinksInternos();
    inicializarImagens();
    inicializarAcessibilidade();

});


/* 02. ATUALIZAÇÃO AUTOMÁTICA DO ANO */

function inicializarAnoAtual() {

    const elementoAno = document.getElementById("current-year");

    if (!elementoAno) return;

    elementoAno.textContent = new Date().getFullYear();

}


/* 03. NAVEGAÇÃO POR LINKS INTERNOS */

function inicializarLinksInternos() {

    const linksInternos = document.querySelectorAll('a[href^="#"]');

    linksInternos.forEach((link) => {

        link.addEventListener("click", (evento) => {

            const destino = link.getAttribute("href");

            if (!destino || destino === "#") return;

            const elementoDestino = document.querySelector(destino);

            if (!elementoDestino) return;

            evento.preventDefault();

            elementoDestino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", destino);

        });

    });

}


/* 04. VERIFICAÇÃO DE IMAGENS */

function inicializarImagens() {

    const imagens = document.querySelectorAll("img");

    imagens.forEach((imagem) => {

        imagem.addEventListener("error", () => {

            imagem.classList.add("imagem-indisponivel");

        });

    });

}


/* 05. ACESSIBILIDADE */

function inicializarAcessibilidade() {

    const linksExternos = document.querySelectorAll(
        'a[target="_blank"]'
    );

    linksExternos.forEach((link) => {

        link.setAttribute("rel", "noopener noreferrer");

    });

}


/* 06. INFORMAÇÕES DO PROJETO */

const produzae = {

    nome: "Produzaê",

    idioma: "pt-BR",

    ano: new Date().getFullYear(),

    versao: "1.0.0"

};
