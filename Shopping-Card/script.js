
let products = document.querySelectorAll(".card");


function updateTotal() {
  let total = 0;

  document.querySelectorAll(".card").forEach((card) => {
    let price = parseInt(card.querySelector(".unit-price").innerText);
    let qty = parseInt(card.querySelector(".quantity").innerText);
    total += price * qty;
  });

  document.querySelector(".total").innerText = total + " $";
}


products.forEach((card) => {
  let plusBtn = card.querySelector(".fa-plus-circle");
  let minusBtn = card.querySelector(".fa-minus-circle");
  let trashBtn = card.querySelector(".fa-trash-alt");
  let likeBtn = card.querySelector(".fa-heart");
  let quantitySpan = card.querySelector(".quantity");


  plusBtn.addEventListener("click", () => {
    quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
    updateTotal();
  });


  minusBtn.addEventListener("click", () => {
    if (parseInt(quantitySpan.innerText) > 0) {
      quantitySpan.innerText = parseInt(quantitySpan.innerText) - 1;
      updateTotal();
    }
  });


  trashBtn.addEventListener("click", () => {
    card.closest(".card-body").remove();
    updateTotal();
  });


  likeBtn.addEventListener("click", () => {
    likeBtn.style.color =
      likeBtn.style.color === "red" ? "black" : "red";
  });
});
