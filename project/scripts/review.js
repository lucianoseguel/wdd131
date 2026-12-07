
cart = []
//------------------------- MENU RESPONSIVE

function togglemenu() {

    let hammenu = document.querySelector(".hammenu").addEventListener("click", () => {
        let header = document.querySelector("header")


        let navitems = document.querySelectorAll(".navitem")
        header.classList.toggle("header_toggle")
        navitems.forEach(item => {
            item.classList.toggle("navitem_active");
        });


        console.log("deployed")

    })


}


//Function to get items from local storage and set them to the cart array
function getCart_items() {

    let cart_items = JSON.parse(localStorage.getItem("cart_list")) || []
    let cart_q = localStorage.getItem("cart-amount") || 0

    cart = cart_items

    cart_amount = cart_q


}


/**------------------------------------------------------------------------------------------------
 *                                         cart counter
 *------------------------------------------------------------------------------------------------**/

function cart_number() {
    const cart_numbner_amount = document.getElementById("cart_amount")

    cart_numbner_amount.textContent = cart.length






}

function display_review () {

let review_message = window.localStorage.getItem("review") || 0

console.log(JSON.parse(review_message))


let review_container = document.getElementById("review-container")
review_container.innerHTML += JSON.parse(review_message)

}





togglemenu()
getCart_items()
cart_number()

display_review()