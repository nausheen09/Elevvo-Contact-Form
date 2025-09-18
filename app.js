
// // Generate more circles dynamically
// const container = document.querySelector(".circle-container");
// const totalCircles = 70;
// for (let i = 0; i < totalCircles; i++) {
//     const circle = document.createElement("div");
//     circle.classList.add("circle");

//     const size = Math.random() * 15 + 10;
//     circle.style.width = `${size}px`;
//     circle.style.height = `${size}px`;

//     circle.style.left = `${Math.random() * 100}%`;
//     circle.style.top = `${Math.random() * 100}%`;

//     circle.style.animationDuration = `${15 + Math.random() * 15}s`;
//     circle.style.animationDelay = `${Math.random() * 20}s`;

//     container.appendChild(circle);
// }


const container = document.querySelector(".circle-container");
const totalCircles = 70;

// purane circles clear kar do (agar dobara call karein)
container.innerHTML = "";

for (let i = 0; i < totalCircles; i++) {
    const circle = document.createElement("div");
    circle.classList.add("circle");

    const size = Math.random() * 15 + 10;
    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;

    // random X, hamesha bottom se start
    circle.style.left = `${Math.random() * 100}%`;
    circle.style.top = `100%`;

    // random speed but NO delay
    circle.style.animationDuration = `${15 + Math.random() * 15}s`;
    circle.style.animationDelay = `0s`;

    container.appendChild(circle);
}




// Form submit event
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // console.log("Full Name:", name);
    // console.log("Email:", email);
    // console.log("Subject:", subject);
    // console.log("Message:", message);

    alert("Form data has been logged in console!");
});
