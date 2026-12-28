
let welcome = prompt("welcome to the bank choose between => 1/sign in ; 2/log in ; 3/change the password; 4/exit ")



// function signin (username , password , checkpass , email , age) {
// username = prompt("enter your name:")
// password = prompt("enter password:")
// checkpass = prompt("confirm your password:")
// email = prompt("enter your email:")
// age = prompt("enter your age:")
// }

let usernames = []
let passwords = []
let emails = []
let ages = []



let username  
let password 
let checkpass  
let email  
let age 

if (welcome == 1  ) {


while (true) {
    username = prompt("Enter your full name (first & last name)");

    if (
        username &&
        username.replaceAll(" ", "").length >= 5 &&
        /^[A-Z][a-z]*(?: [A-Z][a-z]*)*$/.test(username)
    ) {
        break;
    }

    alert("Invalid name! Try again(no special characters or numbers should be included! & the first letter after every space or in the start should be capitilized)");
}


while (true) {
    let email = prompt("enter your email:");

    if (email === null) {
        break;
    }

    if (email !== email.trim()) {

        alert("remove spaces from the beginning or end");

        continue;
    }

    if (email.includes(" ")) {
        alert("spaces are not allowed");
    } 
    else if (email.replaceAll(" ", "").length < 10) {
        alert("email must contain at least 10 characters");
    } 
    else if (email.split("@").length - 1 !== 1) {
        alert("email must contain exactly one @");
    } 
    else if (emails.includes(email)) {
        alert("this email already exists");
    } 
     email = email.toLowerCase();
}

while (true) {
    password = prompt("enter password:")
}




checkpass = prompt("confirm your password:")

age = prompt("enter your age:")

} else if (welcome == 2 ) {

} else if (welcome == 3) {

} else if (welcome == 4) {

} else {
    welcome = prompt("please select a valid ansewers by numbers only")
}



