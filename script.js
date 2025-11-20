//Elements references
const Productscontainer = document.getElementById("ProductsContainer")
const CartContainer = document.getElementById("cartContainer")
const feedbackelement = document.getElementById("feedback");
const clearedFromCart = document.getElementById("clearedCart");
const sortByprice = document.getElementById("sortByPrice")

//default products
const products = [
    {
        id : 1,
        name : "Laptop",
        price : 50000,
    },
    {
        id : 2,
        name : "Phone",
        price : 20000,
    },
    {
        id : 3,
        name : "Tablet",
        price : 5000,
    },
    {
        id : 4,
        name : "Smartwatch",
        price : 1000,
    },
    {
        id : 5,
        name : "HeadPhones",
        price : 500,
    },
];

//empty cart
const cart = [];

//used to reset the timer
let timerId;
clearedFromCart.addEventListener("click", (clearcart));

sortByprice.addEventListener("click",(sortPrice));

function clearcart(){
    cart.length = 0;
    renderCartDetails();
    updateUserFeedback(`cart is cleared`,"success");

}


function sortPrice(){
    cart.sort(function(item1,item2){
        return item1.price-item2.price;
    });
    renderCartDetails()
    
}



function renderProductDetails(){
    products.forEach(function(product){
    //========================================
    // const items = `<div class = "product-row">
    // <p>
    // ${product.name} - Rs. ${product.price}
    // </p>
    // <button>Add to Cart</button>
    // </div>`;
    // console.log(items);
    // Productscontainer.insertAdjacentHTML("beforeend",items);
    //-----------------------OR -----------------------//
    const {id, name, price} = product;
    const divElement = document.createElement('div');
    divElement.className= "product-row";
    divElement.innerHTML = `
    <p> ${name} - Rs. ${price}</p>
    <button onclick = "addToCart(${id})"> Add to Cart </button>
    `;
    Productscontainer.appendChild(divElement);

});
}
function renderCartDetails(){
     CartContainer.innerHTML ="";
    cart.forEach(function(product){
        const {id,name,price} = product;
        
    const cartItemRow = `
    <div class ="product-row">
    <p>${name} - Rs. ${price}</p>
    <button onclick="removeFromCart(${id})"> Remove </button>
    </div>
    `;
    CartContainer.insertAdjacentHTML("beforeend", cartItemRow);


    });
    
    // let totalprice = 0;
    // for (i=0; i<cart.length; i++){
    //     totalprice =totalprice + cart[i].price;

    // }
    const totalprice = cart.reduce(function(acc,currentproduct){
        return acc + currentproduct.price;
    },0);
    const totalCart = document.getElementById("totalPriceCart").textContent = `Rs. ${totalprice}`;

    
}

function addToCart(id){
    //console.log("add to cart clicked", id);
    
    //check if the product is already available in the cart.
    const isCartAvailable = cart.some(function(product){
        return product.id === id;

    });
    console.log(isCartAvailable); 

    if(isCartAvailable){
        updateUserFeedback(`Item already added to the cart`,"error");
    //     const productToAdd = products.find(function(product){
    //     return product.id === id;
    // });

        // feedbackelement.textContent=` Item already added to the cart`;
        return;
    }

    const productToAdd = products.find(function(product){
        return product.id === id;
        

    });

    // function removcart(id){
    //     const RemoveFromCart = cart.filter(function(product){
    //         return product.id !== id;

    //     });

    // }
    // console.log(RemoveFromCart);
    // console.log(productToAdd);
    cart.push(productToAdd);
    // console.log(cart);
    renderCartDetails()

    // const {id:myid,name,price} = productToAdd
    // const cartItemRow = `
    // <div class ="product-row">
    // <p>${name} - Rs. ${price}</p>
    // <button onclick="removeFromCart(${id})"> Remove </button>
    // </div>
    // `;
    // CartContainer.insertAdjacentHTML("beforeend", cartItemRow);
    // feedbackelement.textContent = `${name} is added to the cart`;
    updateUserFeedback(`${productToAdd.name} is added to the cart`, "success");

}



function removeFromCart(id){
    const product = cart.find((product)=> product.id === id);
    // const updatedCart= cart.filter(function(product){
    //     return product.id !== id;
    // });
    const productIndex = cart.findIndex((product)=>product.id === id);
    cart.splice(productIndex, 1);
    // console.log(updatedCart);
    // cart = updatedCart;
    updateUserFeedback(`${product.name} is removed from the cart`,"error");
    renderCartDetails();
}
// console.log(removeFromCart);






function updateUserFeedback(msg, type){
    clearTimeout(timerId);
    feedbackelement.style.display = "block";
    //type-success(green), error(red)
    if (type === "success"){
        feedbackelement.style.backgroundColor = 'Green';
    }
    if (type === "error"){
        feedbackelement.style.backgroundColor = "red";
    }
    feedbackelement.textContent = msg;

    timerId = setTimeout(function(){
        feedbackelement.style.display="none";
    }, 3000);
}



renderProductDetails();
