// LOOPS 

// 1. For loop

// for (let i = 0; i < 5; i++) {
//     console.log('good morning?');
// }



// let items = ['Bread', 'Milk', 'Sugar', 'Eggs', 'Rice'];
// console.log(items.length);

// for (let i = 0; i < items.length; i++) {
//     console.log('Item: ' + items[i]);
// }




// for (let attempt = 1; attempt <= 3; attempt++) {
//     console.log('Enter PIN ' + attempt);
// }



// for (let i = 0; i <= 20; i++) {
//     if (i % 2 === 0) { // Even numbers
//         console.log(i);
//     }
// }

// for (let i = 0; i <= 20; i++) {
//     if (i % 2 != 0) { // Odd numbers
//         console.log(i);
//     }
// }

// let sum = 0
// for (let i = 0; i <= 20; i++) {
//     sum = sum + i
// }
// console.log(sum)


// let sum = 0;
// for (let i = 0; i <= 10; i++) {
//     if (i % 2 === 0) {
//     sum = sum + i
//     }
// }
// console.log(sum)
// // 2. while loop
// // 3. do...while loop



// let items = ['Bread', 'Milk', 'Sugar', 'Eggs', 'Rice'];
// let prices = [70, 70, 350, 450, 300]

// for (let i = 0; i < items.length; i++) {
//     console.log(items[i] + ' ' + prices[i])
// }

// 1.
// for (let i = 50; i >= 1; i--) {
//     console.log(i);
// }

// let num = 50;

// while (num >= 1) {
//     console.log(num);
//     num--;
// }



// 2. 

// let password = 1234;
// let attempts = 3;

// for (let i = 1; i <= attempts; i++){
//     let enteredPin = Number(prompt('Enter PIN:'));

//     if (enteredPin === password){
//         console.log('Access Granted.');
//         break;
//     } else {
//         console.log('Access Denied.')
//     }
// }



// 3. Factorial
// Example: 5! = 5 × 4 × 3 × 2 × 1 = 120

let fact = 1;

for (let i = 5; i >= 1; i--) {
    fact = fact * [i];
}

console.log(fact)