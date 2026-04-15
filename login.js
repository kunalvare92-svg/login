function register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        document.getElementById("message").innerText = "Fill all fields!";
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    document.getElementById("message").innerText = "Registered Successfully!";
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {
        document.getElementById("message").innerText = "Login Successful!";
        window.location.href = "home.html";
    } else {
        document.getElementById("message").innerText = "Invalid Credentials!";
    }
}