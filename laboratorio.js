const registroLaboratorio = [
    {nombre: "Nataly", horasAcumuladas: 15, tieneSancion: true},
    {nombre: "Alejandro", horasAcumuladas: 20, tieneSancion: false},
    {nombre: "Lili", horasAcumuladas: 7, tieneSancion: false}
];

registroLaboratorio.forEach((estudiante) => {
    if (estudiante.horasAcumuladas > 10 && estudiante.tieneSancion === false) {
        console.log(`Acceso concedido a: ${estudiante.nombre}`);
    } else {
        console.log(`Acceso denegado para: ${estudiante.nombre}`);
    }
});