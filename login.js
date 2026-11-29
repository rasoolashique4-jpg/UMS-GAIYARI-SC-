function checkLogin() {
    let enteredUdise = document.getElementById("udise").value;
    let enteredPassword = document.getElementById("password").value;

    if (enteredUdise === "10071206704" && enteredPassword === "Esks@4321") {
        alert("Login Successful!");
        document.getElementById("login-section").style.display = "none";
    } else {
        alert("Wrong UDISE Code or Password!");
    }
}
 
