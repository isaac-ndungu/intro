
let userName = prompt("Please enter your full name:");
let dob = prompt("Please enter your year of birth:");

userName = userName.trim();

let age = 2026 - parseInt(dob); 

let employee = {
    userName: userName,
    dob: dob,
    age: age,
};

console.log(employee);