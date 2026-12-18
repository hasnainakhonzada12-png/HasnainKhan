
function showMessage() {
    alert("Welcome to My Website!");
}

function sendMessage() {
    let name = document.getElementById("name").value;

    if (name.trim() === "") {
        alert("Please enter your name!");
    } else {
        alert("Thank you, " + name + "!");
        document.getElementById("name").value = "";
    }
}
