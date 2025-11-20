function signin(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error")
    
    if(email ==="admin" && password ==="12345"){
        alert("Sign In Successful!")
        window.locationhref="dashboard.html";
    } else {
        error.textcontent = "Invalid Username or Password"
    }
}