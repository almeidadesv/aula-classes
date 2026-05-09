const elemento = {
    body: document.querySelector("body"),
    h1: document.querySelector("h1"),
    button: document.querySelector("button"),
};

elemento.button.addEventListener("click", () => {
    console.log("Clicou!");

    elemento.body.classList.toggle("dark-mode")
    elemento.h1.classList.contains("h1")
    elemento.button.classList.contains("button")

    if (elemento.body.classList.contains("dark-mode")){
        elemento.h1.innerText = "Modo Escuro Ativado";
        elemento.button.innerText = "Modo claro"
    }
    else {elemento.h1.innerText = "Modo Claro Ativado";
        elemento.button.innerText = "Modo escuro"
    }
});