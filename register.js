document.getElementById("registerForm")
.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const user={

name:name,

email:email,

password:password

};

localStorage.setItem("user",JSON.stringify(user));

alert("Registration Successful");

window.location.href="login.html";

});