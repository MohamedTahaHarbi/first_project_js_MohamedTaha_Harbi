
let welcome = prompt("welcome to the bank choose between => 1/sign in ; 2/log in ; 3/change the password; 4/exit ")

let usernames = [""]
let passwords = [""]
let emails = [""]
let ages = [""]


let username  
let password 
let checkpass  
let email  
let age 
let loggeduser
let loggedmail
let loggedpass
let changepass
let balance = 10000
let withdraw
let deposit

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

    alert("Invalid name Try again(no special characters or numbers should be included & the first letter after every space or in the start should be capitilized)");
}

email = prompt("enter your email")
while (email !== null &&(email !== email.trim() || email.includes(" ") || email.replaceAll(" ", "").length < 10 || email.split("@").length - 1 !== 1 || emails.includes(email.toLowerCase()))) {
  email = prompt("invalid email")
}
if (email !== null) {
    email = email.toLowerCase();
    emails.push(email);
    alert("Email saved successfully!");
}
age = prompt("enter your age:")

while (age !== null && !/^(1[89]|[2-9][0-9])$/.test(age)) {

     age = prompt("invalid age; Numbers only, maximum 2 digits");

}
if (age !== null) {
    ages.push(age)
}


password = prompt("enter password:")
while ( password !== password.trim() || password.includes(" ") || password.length < 7 || !/[@#\-+*/]/.test(password)) {
password = prompt("invalid password (password must not contain spaces or more than one special character and must be over 7 characters)")

}
if (password !== null) {
    passwords.push(password)
    alert("Password saved successfully!");
}

checkpass = prompt("confirm your password:")

while (checkpass !== password) {
    checkpass = prompt("the passwords arent similar , try again")
}
if (checkpass !== null ) {
    alert("your account have been created sucessfuly")
}


} else if (welcome == 2 ) {

    loggedmail = prompt("enter your email")
  
while (true) {
    if (emails.includes(loggedmail)) {
        break;
    } else {
        loggedmail= prompt("unexisted email try again")
    }
}

loggedpass = prompt("enter your password")

while (true) {
    if (passwords.includes(loggedpass)) {
        break;
    } else {
        loggedpass= prompt("unexisted password try again")
    }
}
    
alert("welcome to the bank your balance is " + balance )
bank = prompt("select an option => 1/logout ; 2/withdraw money ; 3/deposit money ; 4/take a loan ; 5/invest ; 6/history")

if (bank == 1) {
    alert("you've loged out")
    welcome = prompt("welcome to the bank choose between => 1/sign in ; 2/log in ; 3/change the password; 4/exit ")

}else if (bank == 2){
withdraw = prompt("how much you wanna withdraw?")

    balance = balance - withdraw

    alert("your balnce now is " + balance + "youve withdrawed: " + withdraw)

}else if (bank == 3){
    
deposit = prompt("how much you wanna deposit?")

while (deposit > 1000) {
if (deposit > 1000) {
    alert("you cant deposit more than 1000 dh")
}else {
    balance = balance + deposit
}
}

}else if (bank == 4){
    
}else if (bank == 5){
    
}else if (bank == 6){
    
} else {
    alert("choose an option (numbers on the screen only)")
}

} else if (welcome == 3) {

changepass = prompt("enter your email to change your password")

while (true) {
    if (emails.includes(loggedmail)) {
        
        changer = prompt("enter the new password")
        passwords.splice(1,0,changer)
        break;
    } else {
        loggedmail= prompt("unexisted email try again")
    }
}

} 
else if (welcome == 4) {
alert("welcome anytime!")
} else {
    while (!welcome || welcome > 5) {
        welcome = prompt("please select a valid ansewers by numbers only")       
    }
    
}




