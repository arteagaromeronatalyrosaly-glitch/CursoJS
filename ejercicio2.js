const clima = document.getElementById("texto-clima");
clima.innerText = "Reporte: Soleado y despejado";

const icono = document.getElementById("icono-clima");
icono.setAttribute("src", "soleado.jpg");
icono.setAttribute("alt", "Día soleado");

const enlace = document.getElementById("enlace-fuente");
enlace.setAttribute("href", "https://clima.unam.mx");
enlace.innerText = "Ver mapa meteorológico actualizado";