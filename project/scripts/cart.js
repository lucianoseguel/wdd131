const products = {
    "P001": {
        name: "Large Mediterranean Salad",
        price: 12.50,
        description: "A vibrant mix of fresh romaine lettuce, ripe tomatoes, crisp cucumber, crumbled feta cheese, and a light, homemade olive oil vinaigrette. High in vitamins and healthy fats.",
        stock: 45,
        imagePath: "images/Products/Large-Mediterranean-Salad.jpg"
    },
    "P002": {
        name: "Grilled Chicken & Veggie Sandwich",
        price: 8.99,
        description: "Whole-grain bread filled with grilled lean chicken breast, fresh spinach, sliced bell peppers, and a light Dijon mustard spread.",
        stock: 62,
        imagePath: "images/Products/Grilled Chicken & Veggie Sandwich.jpg"
    },
    "P003": {
        name: "Vegan Quinoa Power Bowl",
        price: 14.75,
        description: "Fluffy quinoa base topped with black beans, avocado slices, corn kernels, and a zesty lime-cilantro dressing. Excellent source of plant-based protein.",
        stock: 30,
        imagePath: "images/Products/Vegan Quinoa Power Bowl.jpg"
    },
    "P004": {
        name: "Energizing Green Smoothie",
        price: 7.50,
        description: "A nutrient-dense blend of fresh spinach, green apple, banana, chia seeds, and almond milk for sustained energy.",
        stock: 88,
        imagePath: "images/Products/Energizing Green Smoothie.jpg"
    },
    "P005": {
        name: "Hummus & Veggie Wrap",
        price: 6.50,
        description: "Whole wheat tortilla filled with creamy homemade hummus, shredded carrots, sliced cucumber, and fresh sprouts for a light meal.",
        stock: 55,
        imagePath: "images/Products/Hummus & Veggie Wrap.webp"
    },
    "P006": {
        name: "Baked Salmon with Asparagus",
        price: 22.00,
        description: "Flaky salmon fillet baked with lemon and herbs, served alongside tender, lightly roasted asparagus spears.",
        stock: 18,
        imagePath: "images/Products/Baked Salmon with Asparagus.webp"
    },
    "P007": {
        name: "Greek Yogurt & Berries",
        price: 4.25,
        description: "Thick, creamy Greek yogurt naturally sweetened with a handful of fresh blueberries and raspberries.",
        stock: 95,
        imagePath: "images/Products/Greek Yogurt & Berries.webp"
    },
    "P008": {
        name: "Avocado & Egg Toast",
        price: 5.50,
        description: "Hearty whole-grain toast topped with mashed avocado, a perfectly poached egg, and a sprinkle of red pepper flakes.",
        stock: 70,
        imagePath: "images/Products/Avocado & Egg Toast.webp"
    },
    "P009": {
        name: "Turkey & Veggie Wrap",
        price: 9.50,
        description: "Whole wheat wrap filled with lean turkey slices, crisp lettuce, tomato, and a light layer of low-fat cheese.",
        stock: 40,
        imagePath: "images/Products/Turkey & Veggie Wrap.webp"
    },
    "P010": {
        name: "Tropical Fruit Smoothie",
        price: 8.00,
        description: "A refreshing blend of mango, pineapple, coconut water, and a touch of ginger for an exotic and revitalizing taste.",
        stock: 65,
        imagePath: "images/Products/Tropical Fruit Smoothie.webp"
    },
    "P011": {
        name: "Veggie Spring Rolls",
        price: 7.00,
        description: "Crispy rice paper rolls filled with julienned carrots, shredded cabbage, and savory tofu for a light appetizer.",
        stock: 50,
        imagePath: "images/Products/Veggie Spring Rolls.webp"
    },
    "P012": {
        name: "Nuts & Fruit Snack Mix",
        price: 4.99,
        description: "A perfect grab-and-go mix of raw almonds, walnuts, and fresh dried cranberries for a satisfying energy boost.",
        stock: 110,
        imagePath: "images/Products/Nuts & Fruit Snack Mix.webp"
    },
    "P013": {
        name: "Lentil & Vegetable Salad",
        price: 11.25,
        description: "Hearty salad featuring cooked lentils, finely chopped onion, fresh tomato, and parsley tossed in a light lemon-tahini dressing.",
        stock: 35,
        imagePath: "images/Products/Lentil & Vegetable Salad.webp"
    },
    "P014": {
        name: "Wholemeal Turkey Sandwich",
        price: 7.99,
        description: "A satisfying sandwich on wholemeal bread with lean turkey slices, crisp lettuce, and fresh tomato slices.",
        stock: 58,
        imagePath: "images/Products/Wholemeal Turkey Sandwich.webp"
    },
    "P015": {
        name: "Baked Fruit Dessert",
        price: 5.75,
        description: "A naturally sweet and wholesome dessert of baked apples and mixed berries, lightly spiced with cinnamon.",
        stock: 90,
        imagePath: "images/Products/Baked Fruit Dessert.webp"
    }
};


let cart = []
let cart_amount = null
let final_price = 0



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


/**------------------------------------------------------------------------------------------------
 *                                         TICKET GENERATOR
 *------------------------------------------------------------------------------------------------**/


function new_cart_generator() {
    



    let new_products = Object.entries(products).map(([key, value]) => [key, value]);

    let new_cart = new_cart_formater(cart)
    let  new_final_cart  = []

    /**--------------------------------------------
     *               Creating new cart for display in DOM
     *---------------------------------------------**/
    for (let i = 0; i < new_cart.length; i++) {
        
        for(let j = 0; j < new_products.length; j++){
            if(new_cart[i][0] === new_products[j][0] && new_cart[i][1] > 0){
            console.log(new_products[j][1].name + " " + (new_products[j][1].price * new_cart[i][1]) + " " + new_products[j][1].imagePath)
            new_final_cart.push([new_products[j][1].name, new_products[j][1].price, new_products[j][1].imagePath, new_cart[i][1]])
            // [NAME, PRICE, IMAGE, QUANTITY]

            }

        }
    
    }

    ticket_creator(new_final_cart)

    


}

/**-----------------------------------------------------------------------------------------------------------------------
 *                                                    REturner for new cart to add
 *-----------------------------------------------------------------------------------------------------------------------**/


function new_cart_formater(cart_items){
    
    let new_cart = [["P001", 0], ["P002", 0], ["P003", 0], ["P004", 0], ["P005", 0], ["P006", 0], ["P007", 0], ["P008", 0], ["P009", 0], ["P010", 0], ["P011", 0], ["P012", 0], ["P013", 0], ["P014", 0], ["P015", 0]];

    new_cart.forEach((item) => {
    
        for (let i = 0; i < cart_items.length ; i++) {
            if (item[0] == cart_items[i]){
                item[1] += 1;
            
            }
        }
    })



        return(new_cart)

}


/**=======================================================================================================================
 *                                                    DISPLAY CARD CREATOR
 *=======================================================================================================================**/


function ticket_creator(new_final_cart){

let ticket_container = document.getElementById("cart-items-container")

 // [NAME, PRICE, IMAGE, QUANTITY]
    new_final_cart.forEach(item =>{
        ticket_container.innerHTML +=`
        <div class="ticket-item-container">
         <img src="${item[2]}" alt="${item[0]}" class="ticket-image" loading="lazy">
         <div>
          <p>Name: ${item[0]}</p>
         <p>Price unit: ${item[1]}</p>
         <p>Quantity: ${item[3]}</p>
         <p>Subtotal price: ${item[1] * item[3]}    </p>
                </div>
        </div>

        ` 
        final_price += (item[1] * item[3])


    })

    ticket_container.innerHTML += `<div class="total-price">
    <button id="reset-button">RESET</button>

    <h2>Total price: ${final_price.toFixed(2)}</h2>
    </div>`


    const reset_button = document.getElementById("reset-button")
    reset_button.addEventListener('click', () => {

        localStorage.setItem("cart_list" ,0)
        cart_number()
        location.reload();
    
    })


}


/**------------------------------------------------------------------------------------------------
 *                                         SUBMIT BUTTON
 *------------------------------------------------------------------------------------------------**/




function submit_checker() {

let sumbit_button = document.getElementById("submit-button")

sumbit_button.addEventListener("click", function () {


         let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let city = document.getElementById("city").value;
    //let zip_code = document.getElementById("zip-code").value;
    //let country = document.getElementById("country").value;
    let payment_method = document.getElementById("payment").value;
    let total_price = final_price
    
        const message = `
           <h2>Order Details</h2>
            <p>Name: ${name}</p>
            <p>Email: ${email}</p>
            <p>Phone: ${phone}</p>
            <p>Address: ${address}</p>
            <p>City: ${city} </p>
            <p>Payment Method: ${payment_method}</p>
            <p>Total Price: ${total_price} </p>
            <h3> Thanks for buy    </h3>


        ` 


    window.localStorage.setItem("review", JSON.stringify(message))
        
        
    })

}



/**-----------------------------------------------------------------------------------------------------------------------
 *                                                    EXECUTION
 *-----------------------------------------------------------------------------------------------------------------------**/

getCart_items()
togglemenu()
cart_number()
new_cart_generator()
document.addEventListener("DOMContentLoaded", submit_checker());