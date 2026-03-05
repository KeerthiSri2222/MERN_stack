//let var char


let a=10
console.log(a)
// a=11
// console.log(a)
// let a=12
// console.log(a)
    


var b=20
console.log(b)  
b=21
console.log(b)
var b=22
console.log(b)

const c=30
console.log(c)  
// c=31
// console.log(c)
// const c=32
// console.log(c)

//Hoisting
console.log(d) //undefined
var d=40
console.log(d) //40

var d
console.log(d) //undefined
d=40
console.log(d) //40
    
// console.log(e) //ReferenceError: Cannot access 'e' before initialization
let e=50
console.log(e) //50

console.log(f) //ReferenceError: Cannot access 'f' before initialization
const f=60
console.log(f) //60

