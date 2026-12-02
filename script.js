const marcadores = document.querySelectorAll(".marcador");

marcadores.forEach((marcador) => {
    marcador.addEventListener("click", () => {
        const conteudo = marcador.nextElementSibling;
        
        if (conteudo.classList.contains("hide")) {
            conteudo.classList.remove("hide");
            conteudo.classList.add("animar");
        } else {
            conteudo.classList.remove("animar");
            conteudo.classList.add("hide");
        };
    });
});