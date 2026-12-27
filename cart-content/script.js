const storedItems = localStorage.getItem("cart-items")
let retrievedItems = storedItems ? JSON.parse(storedItems) : [];
const itemsContainer = document.querySelector(".content-display");
const cartCount = document.querySelector(".cart-count");
const cartRes = retrievedItems.length;

if(retrievedItems.length === 0){
    const emptyCart = document.createElement("h1");
    emptyCart.classList.add("no-item");
    itemsContainer.append(emptyCart);
    emptyCart.textContent = "No items available!";
}
else{
    retrievedItems.forEach(element => {
        const div = document.createElement("div");
        div.classList.add("items");
        itemsContainer.append(div);

        // adding name
        const h1 = document.createElement("h1");
        h1.classList.add("item-title");
        div.append(h1);
        h1.textContent = element.name;

        // adding price
        const price = document.createElement("p");
        price.classList.add("item-price");
        div.append(price);
        price.textContent = `$${element.price}`;

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("remove-item");
        div.append(removeBtn);
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function() {
            retrievedItems = retrievedItems.filter((product) => {
                return product.id !== element.id;
            })
            localStorage.setItem("cart-items", JSON.stringify(retrievedItems));
            location.reload();
        })

        cartCount.textContent = cartRes;
        cartCount.style.display = "block";
    });
    const totalPrice = document.createElement("span");
    totalPrice.classList.add("total-price");
    itemsContainer.append(totalPrice);
    let total = retrievedItems.reduce((total, item) => {
        return total += item.price;
    }, 0)
    totalPrice.textContent = `Total: $${total.toFixed(2)}`;

}