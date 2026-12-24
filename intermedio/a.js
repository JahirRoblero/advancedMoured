//Funciones avanzadas

function suma(a, b) {
  return a + b;
}

b = 6 + suma(4, 5);
console.log(b);

//Ciudadabis de primera clase
const greet = function (name) {
  console.log(`Hola ${name}`);
};

greet("Juan");

function processGreeting(greetFunction, name) {
  greet(name);
}

function returnGreeting() {
  return greet;
}

returnGreeting("Pedro");
processGreeting(greet, "Jahir procesado");

const greet2 = returnGreeting();
greet2("braiz");

//Arrow Functions avanzadas

const myFunc2 = (name) => {
  console.log(`hola ${name}`);
};

const greetArrow = (name) => {
  console.log(`Hola ${name}`);
};
greetArrow("Ana");

//Tenemos arrowFunction Con retorno ficticio, cuando  el cuerpo de la función es una sola línea, podemos omitir las llaves y el return
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;
console.log(multiply(3, 4));
console.log(divide(10, 2));

//Objetos
let person = {
  name: "Jahir",
  age: 37,
  alias: "lobo",
};

person.name = "Jahir.exe";
console.log(person.name);

let person2 = {
  name: "Dulce",
  age: 30,
  alias: "Bruja dulce",
  walk: function () {
    console.log(`${this.name} está caminando`);
  },
};

person2.walk();
// - this léxico
const handler = {
  name: "Jahir Cabron",
  greeting: function () {
    console.log(`hola, ${this.name}`);
  },
  arrowGretting: () => {
    console.log(`hola, ${this.name}`);
  },
};

//cuando hablamos del arrowfunction, podemos checar que esas funciones crean un contesto nuevo

handler.greeting();
handler.arrowGretting();
