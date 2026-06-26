const calculadora = {
    marca:"Casio",
    
    modelo: "Fx-991CW",
    tipo: "Cientifica",
    encendida: false
};

console.log(calculadora.marca);
console.log(calculadora["modelo"]);
console.log(calculadora.encendida);
calculadora.teclas = 417;
console.log(calculadora.teclas);
delete calculadora.tipo;
console.log(calculadora.tipo);