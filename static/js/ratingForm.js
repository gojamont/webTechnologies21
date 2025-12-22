document.addEventListener("DOMContentLoaded", function() {
    const stars = document.getElementsByClassName("form-star");
    const ratingField = document.getElementById("rating_field");
    addStarEvents(stars, ratingField);

    const productId = window.location.pathname.split("/").pop().split("?")[0]; 
    const reviewForm = document.getElementById("review_form");
    reviewForm.addEventListener("submit", function(e) {
        submitReview(e, productId);
    });
});

function addStarEvents(stars, ratingField) {
    for (let i = 0; i < stars.length; i++) {
        let star = stars[i];
        star.addEventListener("click", function() {
            selectStarRating(i + 1, stars, ratingField);
        });
    }
}

function selectStarRating(n, stars, ratingField) {
    ratingField.value = n;
    for (let i = 0; i < stars.length; i++) {
        let star = stars[i];
        star.innerHTML = (i < n) 
            ? '<i class="fa-solid fa-star"></i>' 
            : '<i class="fa-regular fa-star"></i>';
    }
}


function submitReview(e, productId) {
    e.preventDefault();

    const form = e.target;
    const csrfToken = form.querySelector("[name=csrfmiddlewaretoken]").value;
    const errorSpan = form.querySelector(".error-message");

    errorSpan.textContent = ""; // clear error message

    // get data
    const review_data = {
        reviewRating: form.review_rating.value,
        reviewText: form.review_text.value
    };

    fetch(`/product/${productId}/review/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken
        },
        body: JSON.stringify(review_data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            form.reset();
            location.reload(); // reload to show new review
        } else {
            errorSpan.textContent = data.message || "Error submitting review."; // show error message
        }
    })
    .catch(error => {
        console.error("Error:", error);
        errorSpan.textContent = "Something went wrong. Please try again.";
    });
}
