const titulo = document.getElementById("titulo-principal");
console.log("Resultado del getElementById");
console.log(titulo);

const titulo2 = document.getElementById("seccion-perfil");
console.log("Resultado del getElementById");
console.log(titulo2);

const parrafos = document.getElementsByTagName("p");
console.log(parrafos);

const subtitulos = getElementsByClassName("subitulo");
console.log(subtitulos[0]);

const nombre = document.querySelector("#nombre-alumno");
console.log(nombre);

const estatus = document.querySelector("#estatus-alumno");
console.log(estatus);

const tarjetas = document.querySelectorAll(".tarjeta");
for (let tarjeta of tarjetas) {
    console.log(tarjeta);
}