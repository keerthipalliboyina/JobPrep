window.onload = function(){

    loadProfile();

}

function loadProfile(){

    document.getElementById("name").value =
    localStorage.getItem("name") || "";

    document.getElementById("email").value =
    localStorage.getItem("email") || "";

    document.getElementById("college").value =
    localStorage.getItem("college") || "";

    document.getElementById("branch").value =
    localStorage.getItem("branch") || "";

    document.getElementById("year").value =
    localStorage.getItem("year") || "";

    document.getElementById("cgpa").value =
    localStorage.getItem("cgpa") || "";

    document.getElementById("skills").value =
    localStorage.getItem("skills") || "";

    document.getElementById("company").value =
    localStorage.getItem("company") || "";

    document.getElementById("role").value =
    localStorage.getItem("role") || "";

    document.getElementById("userName").innerText =
    localStorage.getItem("name") || "Guest User";

    document.getElementById("userEmail").innerText =
    localStorage.getItem("email") || "guest@gmail.com";

    const img = localStorage.getItem("profileImage");

    if(img){

        document.getElementById("profileImage").src = img;

    }

}

function saveProfile(){

    localStorage.setItem("name",document.getElementById("name").value);

    localStorage.setItem("email",document.getElementById("email").value);

    localStorage.setItem("college",document.getElementById("college").value);

    localStorage.setItem("branch",document.getElementById("branch").value);

    localStorage.setItem("year",document.getElementById("year").value);

    localStorage.setItem("cgpa",document.getElementById("cgpa").value);

    localStorage.setItem("skills",document.getElementById("skills").value);

    localStorage.setItem("company",document.getElementById("company").value);

    localStorage.setItem("role",document.getElementById("role").value);

    alert("Profile Saved Successfully!");

    loadProfile();

}

document.getElementById("imageUpload").addEventListener("change",function(e){

    const reader = new FileReader();

    reader.onload = function(){

        document.getElementById("profileImage").src = reader.result;

        localStorage.setItem("profileImage",reader.result);

    }

    reader.readAsDataURL(e.target.files[0]);

});