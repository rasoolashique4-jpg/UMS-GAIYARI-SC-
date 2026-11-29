let parts = prompt("अपना UDISE कोड और पासवर्ड कोमा लगाकर डालें:").split(",");
if (parts[0] === "10071206704" && parts[1] === "1234") {
    alert("Login Successful!");
} else {
    alert("Access Denied!");
    document.body.innerHTML = "<h2>Access Denied!</h2>";
}
