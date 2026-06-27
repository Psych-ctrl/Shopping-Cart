// Select all needed elements
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

// Function to update total price
function updateTotal() {

    let totalPrice = 0;

    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {

        const price = parseInt(card.querySelector(".unit-price").textContent);

        const quantity = parseInt(card.querySelector(".quantity").textContent);

        totalPrice += price * quantity;

    });

    total.textContent = totalPrice + " $";
}

// PLUS BUTTON
plusBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        let quantity = this.nextElementSibling;

        quantity.textContent++;

        updateTotal();

    });

});


// MINUS BUTTON
minusBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        let quantity = this.previousElementSibling;

        if(parseInt(quantity.textContent) > 0){

            quantity.textContent--;

            updateTotal();

        }

    });

});


// DELETE BUTTON
deleteBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        this.closest(".card-body").remove();

        updateTotal();

    });

});


// HEART BUTTON
heartBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        this.classList.toggle("liked");

    });

});


// Display total when page loads
updateTotal();