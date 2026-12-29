var usr_name = document.getElementById("name");
var age = document.getElementById("age");
var btn = document.getElementById("btn");

var name_error = document.getElementById("name-error");
var age_error = document.getElementById("age-error");

//! Validations  
//? validations are rule to check the data entered by user in form fields.
btn.addEventListener("click", function () {
    if (usr_name.value === ""){
        name_error.textContent = "Please enter your name";
        name_error.style.color = "red";
    }

    if (age.value === ""){
        age_error.textContent = "Please enter your age";
        age_error.style.color = "red";
    }
    else if(age.value < 18 || age.value > 140){
        age_error.textContent = "You are not eligible to vote";
        age_error.style.color = "red";
    }
    console.log(usr_name.value);
    console.log(age.value);
});

