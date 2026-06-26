const pesoDolar = (monto) => monto / 17.57;
const pesoEuro = (monto) => monto / 19.99;
const pesoYen = (monto) => monto / 0.11;
const pesoLibra = (monto) => monto / 23.17;
const pesoFranco = (monto) => monto / 21.68;

const monto = parseFloat(prompt("¿Cuantos pesos MXN quieres convertir?"));

alert(`Elige una opcion:\n1.- Dolares (USD)\n2.- Euros (EUR)\n3.- Yenes (JPY)\n4.- Libras (GBP)\n5.- Francos (CHF)`);
const opcion = parseInt(prompt("Escribe el numero de la opcion que deseas relizar (1-5):"));
switch(opcion){
  case 1:
    alert(`$${monto} MXN = ${pesoDolar(monto)} USD`);
    break;
  case 2:
    alert(`$${monto} MXN = ${pesoEuro(monto)} EUR`);
    break;
  case 3:
    alert(`$${monto} MXN = ${pesoYen(monto)} JPY`);
    break;
  case 4:
    alert(`$${monto} MXN = ${pesoLibra(monto)} GBP`);
    break;
  case 5:
    alert(`$${monto} MXN = ${pesoFranco(monto)} CHF`);
    break;
  default:
    alert("Opcion invalida. Elige entre 1 y 5.");
}
