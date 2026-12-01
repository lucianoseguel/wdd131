function counter_review() {

  let review_element = document.getElementById("counter-reviews")

  let reviews = Number(window.localStorage.getItem("reviews")) || 0;

  if (reviews == 0) {
    review_element.textContent = "Don´t have any reviews yet!"

  }else{

    review_element.textContent = `You have ${reviews} review(s)`;

  }


}

counter_review();
