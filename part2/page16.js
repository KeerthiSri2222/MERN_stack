function greet(name, callback) {
  callback();
}
greet("keerthi", () => {
  console.log("Hello");
});



function greet(name, callback) {
  callback();
  console.log(`Welcome ${name}`)
}
greet("keerthi", () => {
  console.log("Hello");
});