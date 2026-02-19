function greetings(name = 'Guest') { // giving name a default value
    console.log(`Good Afternoon, ${name}?`);
}
greetings();
greetings('Isaac');



// return 

// Addition
function sumOfNumbers(num1, num2) {
    return num1 + num2;
}
console.log(sumOfNumbers(3, 5))

let sum = sumOfNumbers(10, 20);
console.log(sum);


// Multiplication
function multiplyNumbers(num1, num2){
    return num1 * num2;
}
console.log(multiplyNumbers(6, 9));


// division
function divideNumbers(num1, num2){
    return num1 / num2;
}
console.log(divideNumbers(6, 2));



// Area of circle


function calcCircleArea(radius) {
    return Math.PI * radius ** 2;
}
console.log(calcCircleArea(14).toFixed(2));

// Area of a Rectangle

function calcRectangleArea(length, width) {
    area = length * width;
    return area;
}

console.log(calcRectangleArea(21, 15));

// area of cylinder



// Fibonacci - where each number is the sum of the two preceding ones
// 0, 1, 1, 2, 3, 5, 8


function fibonacciSequence(num) {
    sequence = [];
    for (let i = 1; i)
}


// 

function sumEvenNumbers(num1, num2) {
    let sum = 0;
    for (let i = num1; i <= num2; i++) {
        if (i % 2 == 0) {
            sum += i;
        }
        
    }
    return sum;
}

console.log(sumEvenNumbers(500, 600));



//Arrow functions

const multiplicationOfNumbers = (a, b) => {
    return a * b;
}

console.log(multiplicationOfNumbers(3, 4));

// short-form of above
const multiply = (x, y) => x * y;



