//primitive value types
let name="keerthi"
let age=25
let isStudent=true
let grade=null
let score=undefined

//Non-primitive reference value types
let student={
    name:"keerthi",
    age:25,
}
console.log(student)
const s1=student
s1.name="keerthi"
console.log(student)
console.log(s1)
student.age=26
console.log(student)
console.log(s1) 
