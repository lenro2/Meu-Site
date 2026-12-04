const marcadores = document.querySelectorAll(".marcador");

marcadores.forEach((marcador) => {
    marcador.addEventListener("click", () => {
        const conteudo = marcador.nextElementSibling;
        
        if (conteudo.classList.contains("hide")) {
            conteudo.classList.remove("hide");
            conteudo.classList.add("animar");
            hideIcons();
        } else {
            conteudo.classList.remove("animar");
            conteudo.classList.add("hide");
            showIcons();
        };
    });
});

function hideIcons() {
    window.location.href = "pcbridge://hide";
};

function showIcons() {
    window.location.href = "pcbridge://show";
}

function legacy() {
    window.location.href = "pc.bridge://legacy";
}