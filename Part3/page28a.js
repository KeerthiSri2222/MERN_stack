const products = [
  { id: 1, name: "Product 1", price: 25 },
  { id: 2, name: "Product 2", price: 50 },
  { id: 3, name: "Product 3", price: 45 },
];
let cart = []
//Display all products using forEach
function displayProducts(){
    products.forEach((number)=>{
        console.log(number)
    })

}

//Add product 2 to cart using spread operator with a
//new key quanity and assign 1
function addToCart(id){
    const product = products.find((product) => product.id === id);
    if (product) {
        const cartItem = { ...product, quantity: 1 };
        cart.push(cartItem);
    } else {
        console.log(`Product with id ${id} not found.`);
    }

}
//display cart
function displayCart(){
    console.log(cart)   


}

displayProducts()
addToCart(2)
displayCart()
addToCart(5)
displayCart()



