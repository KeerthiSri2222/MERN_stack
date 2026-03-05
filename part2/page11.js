//Perform addition,subtraction and multiplication
//on two numbers using functions
// function add(x, y) {
//   console.log(x + y);
// }

// function subtract(x, y) {
//   console.log(x - y);
// }

// function multiply(x, y) {
//   console.log(x * y);
// }

// let a = 10;
// let b = 3;
// add(a, b);
// subtract(a, b);
// multiply(a, b);

function calculation(a,b){
  return [a+b, a-b, a*b]
}
const c=calculation(10,3)
console.log(c)