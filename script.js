
function showMessage() 
{
    document.getElementById("message").innerHTML =
        "Welcome to our Student Portal!";
}

document.getElementById("contactForm")
.addEventListener("submit", function(event) 
{

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    document.getElementById("result").innerHTML =
        "Thank you " + name + "! Your details were submitted.";

    console.log("Name:", name);
    console.log("Email:", email);
});
