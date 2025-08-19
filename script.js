// Welcome message when page loads
function welcomeMessage() {
  alert("Welcome to my Mini Website!");
}

// Change background color on button click
function changeBackground() {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "lightblue" ? "white" : "lightblue";
}

// Form validation
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    return false;
  }
  if (!email.includes("@")) {
    alert("Please enter a valid email!");
    return false;
  }
  alert("Thank you for contacting us!");
  return true;
}
