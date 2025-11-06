// Espera o HTML ser totalmente carregado antes de executar o script
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona os elementos do DOM
    const hamburger = document.querySelector(".hamburger-menu");
    const navList = document.querySelector(".nav-list");
    const body = document.querySelector("body");

    // Verifica se os elementos existem antes de adicionar o evento
    if (hamburger && navList && body) {
        
        // Adiciona o evento de 'click' ao ícone do hamburger
        hamburger.addEventListener("click", () => {
            
            // 1. Anima o ícone (transforma em 'X' e vice-versa)
            hamburger.classList.toggle("active");
            
            // 2. Mostra ou esconde o menu (adicionando/removendo a classe)
            navList.classList.toggle("active");

            // 3. Trava o scroll da página quando o menu estiver aberto
            body.classList.toggle("menu-open");
        });
    }

});