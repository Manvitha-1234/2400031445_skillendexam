document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;
    let rating = document.getElementById("rating").value;
    let feedback = document.getElementById("feedback").value;

    // Example output stored in console (you can connect backend later)
    console.log({
        name,
        email,
        course,
        rating,
        feedback
    });

    document.getElementById("message").innerText = "Feedback Submitted Successfully!";

    this.reset();
});
