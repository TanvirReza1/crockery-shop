// helper function
function getElement(id) {
  return document.getElementById(id);
}

// delegation on product-box
getElement("product-box").addEventListener("click", function (e) {
  if (e.target.classList.contains("cart-btn")) {
    const card = e.target.closest(".card"); // find the nearest card element

    // grab product details easily with querySelector
    const productImg = card.querySelector("img").src;
    const productTitle = card.querySelector(".card-title").innerText;
    const productPrice = Number(card.querySelector("span").innerText);

    // update total price
    const totalPrice = Number(getElement("total-price").innerText);
    getElement("total-price").innerText = totalPrice + productPrice;

    // update total quantity
    const totalQuantity = Number(getElement("total-quantity").innerText);
    getElement("total-quantity").innerText = totalQuantity + 1;

    // create new cart item
    const cartContainer = getElement("cart-container");
    const newCart = document.createElement("div");
    newCart.innerHTML = `
      <div class="bg-gray-200 rounded-xl flex justify-between p-4">
        <img src="${productImg}" alt="" class="w-10" />
        <div>
          <h2 class="font-bold">${productTitle}</h2>
          <h2>${productPrice} Tk</h2>
        </div>
      </div>
    `;
    cartContainer.append(newCart);
  }
});

// clear cart button
getElement("btn-clear").addEventListener("click", function () {
  getElement("cart-container").innerHTML = "";
  getElement("total-price").innerText = 0;
  getElement("total-quantity").innerText = 0;
});
