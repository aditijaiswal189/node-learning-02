// console.log(arguments);
// console.log(require("module").wrapper);

const C = require("./test-module-1");
const calc = new C();

console.log(calc.add(2, 3));
console.log(calc.subtract(5, 2));
console.log(calc.multiply(4, 3));
console.log(calc.divide(6, 2));

const { add, subtract, multiply, divide } = require("./test-module-2");
const { greet } = require("./test-module-3");
console.log(add(2, 3));
console.log(subtract(5, 2));
console.log(multiply(4, 3));
console.log(divide(6, 2));

//caching

require("./test-module-3");
// greet();
require("./test-module-3")();
require("./test-module-3")();
require("./test-module-3")();
