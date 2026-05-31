function register() {

    let username =
    document.getElementById("regUser").value;

    let password =
    document.getElementById("regPass").value;

    if(username === "" || password === ""){
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    document.getElementById("message").innerHTML =
    "Registration Successful ✅";
}

function login() {

    let username =
    document.getElementById("loginUser").value;

    let password =
    document.getElementById("loginPass").value;

    let savedUser =
    localStorage.getItem("username");

    let savedPass =
    localStorage.getItem("password");

    if(username === savedUser &&
       password === savedPass){

        document.getElementById("message").innerHTML =
        "Login Successful 🎉";

    } else {

        document.getElementById("message").innerHTML =
        "Invalid Username or Password ❌";
    }
}