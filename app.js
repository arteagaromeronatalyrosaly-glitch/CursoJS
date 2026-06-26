const btnArriba = document.getElementById("btn-arriba");

//Evento scroll
window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        btnArriba.classList.remove("oculto");
    } else {
        btnArriba.classList.add("oculto");
    }
});

//Evento click para el botón
btnArriba.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});