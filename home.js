// Product list
const products = [
 { id: 1, name: "Totebag", price: 250.000 },
 { id: 2, name: "Cap", price: 100.000 },
 { id: 3, name: "Flip-flops", price: 150.000 },
 { id: 4, name: "Pouch", price: 200.000 },
 { id: 5, name: "T-shirt", price: 120.000 },
 { id: 6, name: "Jacket", price: 280.000 },
 { id: 7, name: "Mugs", price: 200.000 },
 { id: 8, name: "Pencil", price: 20.000 },
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

