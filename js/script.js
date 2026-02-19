// 17.02.20205


// let userName = prompt("Please enter your full name:");
// let dob = prompt("Please enter your year of birth:");

// userName = userName.trim();

// let age = 2026 - parseInt(dob); 

// let employee = {
//     userName: userName,
//     dob: dob,
//     age: age,
// };

// console.log(employee);



// 18.02.2025

// 1.   Write a program that checks whether a given number is even or odd and prints the correct result.


let num = 11;

if (num % 2 == 0) {
    console.log('Number is even');
} else {
    console.log('Number is odd');
}



// 2.     Write a program that checks whether a given number is positive, negative, or equal to zero and prints the correct result.


let num1 = 0;

if (num1 > 0) {
    console.log('Your number is positive');
} else if (num1 == 0) {
    console.log('your number is zero');
} else {
    console.log('Your number is negative');
}


// 3. 

let balance = 5000;

let withdraw;

if (withdraw <= 0 || isNaN(withdraw) || withdraw === undefined) {
    console.log('Invalid withdrawal amount.');
} else {
    if (withdraw > balance) {
        console.log('Insufficient Funds.');
    } else {
        balance -= withdraw;
        console.log('Transaction Successful');
        console.log('Remaining balance: ', balance);
    }
}
