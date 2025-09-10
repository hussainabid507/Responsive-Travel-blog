
// // NAVBAR (Hamburger menu toggle)

// const menuToggle = document.getElementById("menu-toggle");
// const navLinks = document.getElementById("nav-links");

// if (menuToggle) {
//   menuToggle.addEventListener("click", () => {
//     navLinks.classList.toggle("active"); 
//   });
// }


// // THEME TOGGLE (Light / Dark mode)

// const themeToggle = document.getElementById("theme-toggle");
// const body = document.body;

// // Check saved theme in localStorage
// if (localStorage.getItem("theme") === "dark") {
//   body.classList.add("dark");
// }

// // Toggle theme on button click
// if (themeToggle) {
//   themeToggle.addEventListener("click", () => {
//     body.classList.toggle("dark");

//     // Save user choice
//     if (body.classList.contains("dark")) {
//       localStorage.setItem("theme", "dark");
//     } else {
//       localStorage.setItem("theme", "light");
//     }
//   });
// }


// // READ MORE (Show hidden blog content)

// const readMoreBtn = document.getElementById("read-more");
// const fullContent = document.getElementById("full-content");

// if (readMoreBtn) {
//   readMoreBtn.addEventListener("click", () => {
//     fullContent.style.display = "block"; // show hidden content
//     readMoreBtn.style.display = "none";  // hide button
//   });
// }


// // COMMENT FORM 

// const commentForm = document.getElementById("comment-form");
// const commentsList = document.getElementById("comments-list");

// // Load saved comments
// let comments = JSON.parse(localStorage.getItem("comments")) || [];
// displayComments();

// if (commentForm) {
//   commentForm.addEventListener("submit", (e) => {
//     e.preventDefault();

//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const message = document.getElementById("message").value.trim();

//     // Validation
//     if (!name || !email || !message) {
//       alert("All fields are required!");
//       return;
//     }

//     const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
//     if (!email.match(emailPattern)) {
//       alert("Enter a valid email!");
//       return;
//     }

//     // Save comment
//     const newComment = { name, message };
//     comments.push(newComment);
//     localStorage.setItem("comments", JSON.stringify(comments));

//     // Show on page
//     displayComments();

//     // Reset form
//     commentForm.reset();
//   });
// }

// // Show comments
// function displayComments() {
//   if (!commentsList) return;

//   commentsList.innerHTML = "";
//   comments.forEach((comment) => {
//     const div = document.createElement("div");
//     div.classList.add("comment");
//     div.innerHTML = <strong>${comment.name}</strong>:{comment.message};
//     commentsList.appendChild(div);
//   });
// }