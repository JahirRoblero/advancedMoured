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
// - this léxico, cuandp seleccionnamos una variable que esta dentro de nuestro objeto ponemos el this
const handler = {
  name: "Jahir Cabron",
  greeting: function () {
    console.log(`hola, ${this.name}`);
  },
  arrowGretting: () => {
    console.log(`hola, ${this.name}`); //Las arrowfunnction crean su propio contexto, por eso aqui nos da el undefined
  },
};

//cuando hablamos del arrowfunction, podemos checar que esas funciones crean un contesto nuevo

handler.greeting();
handler.arrowGretting();

//LIFE (Expresión de funcion invocada inmediatamente)

//- LIFE clasico

(function () {
  console.log("Life clasico");
})();

(() => {
  console.log("Life con arrow function");
})();

//Parametros rest (...), cuando no sabemos que parametreos puede recibir una funcion ponemos los parameteros rest
//El parametro rest, genera un arreglo en automatico de los parametros.
function sum(...numbers) {
  console.log(numbers);
  for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
  }

  for (let numero of numbers) {
    console.log(numero);
  }

  let result = 0;

  for (let numero2 of numbers) {
    result = result + numero2;
  }
  return result;
}

console.log(sum(1, 2, 3, 4, 5));

//Operador spread (...), expandir elementos de un arreglo
const numbers = [1, 2, 3, 4];

function sumWithSpread(a, b, c) {
  return a + b + c;
}

console.log(sumWithSpread(1, 2, 3));
//El arreglo puede tener mas y nmo hay problema, porque solo desempaqueta los primeros 3 valores que necesita y con los que encaja
//Pero si le meto menos si hay problemas, porque c no es nada
console.log(sumWithSpread(...numbers)); //Con los 3 puntos empacamos y desempaquetamos arreglos

//Clousers (Clausuras)
//Una clausura ocurre cuando una función que es interna a otra función va acceder a variables de la función externa
function createCounter() {
  let counter = 0;
  return function () {
    counter++;
    console.log(`Contador: ${counter}`);
  };
}

const counter = createCounter();
counter();
counter();
counter();

//Aqui los contadores dependera de la variable donde estemos guardando los valores por ejemplo
const counter2 = createCounter();
counter2();
counter2();
counter2();

//Recursividad
//La recursividad es una función que se llama asi mismoi

//calcular factorial
function factorial(numero) {
  if (numero == 0) {
    return 0;
  }
  if (numero == 1) return 1;
  return numero * factorial(numero - 1);
}

console.log(factorial(5));

//Funciones parciales, es la idea de dividir una función con varios parametros en funciones mas pequeñas que reciben partye de los parametros
//Y retorna una nueva función que espera los siguientes parametros.
function partialSum(a) {
  return function (b, c) {
    return sum(a, b, c);
  };
}

//Para lo que nos sirve esque tenemos un valor fijo que no cambia, y entonces no es nnnecesario
//pasar siempre todos los parametros de la función
const sumwith = partialSum(4);
console.log(sumwith(2, 3));
console.log(sumwith(1, 3));

//currying
//Transformar una función que recibe varios parametros en una disfunción que en realidad
//va a recibir uno cada vez
function currySum(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

const sumAB = currySum(15)(13);
const sumC = sumAB(3);
console.log(sumAB(3));
console.log(sumAB(1));
console.log(sumAB(10));

//CALLBACKS
//El concepto de callbacks esque a una funcion le pasamos otra función como argumento
