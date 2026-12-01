const products = [
  {
    id: "fc-1888",
    name: "flux capacitor",
    averagerating: 4.5
  },
  {
    id: "fc-2050",
    name: "power laces",
    averagerating: 4.7
  },
  {
    id: "fs-1987",
    name: "time circuits",
    averagerating: 3.5
  },
  {
    id: "ac-2000",
    name: "low voltage reactor",
    averagerating: 3.9
  },
  {
    id: "jj-1969",
    name: "warp equalizer",
    averagerating: 5.0
  }
];




let product_selector = document.getElementById("product")


for (let i = 0; i < products.length; i++) {

  let element = document.createElement("option")
  element.textContent = products[i].name.toUpperCase()
  product_selector.appendChild(element)

}






function add_review (){
    let submit_button = document.getElementById("submit-button-counter")
    
    let reviews = Number(window.localStorage.getItem("reviews")) || 0;


    submit_button.addEventListener('click', function() {
    reviews++
    window.localStorage.setItem("reviews", reviews);

    
    })


}


add_review()