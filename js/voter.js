// write a function that checks whether a person can vote


// function voterVerification(age, national, ) {
//     if (age >= 18) {
//         return "You are eligible to Vote";
//     } else {
//         return "your age is below 18, you cannot vote!"
//     }
    
// }

// console.log(voterVerification(12));



// 

function voterVerification(age, idNumber, voterNumber) {
    if (age < 18 || age == NaN) {
        return 'Your age is below 18!'
    } else if (!idNumber) {
        return "You need to have a national Id to vote!"
    } else if (!voterNumber) {
        return 'You are not registered as a voter.'
    } else {
        return 'you are eligble to vote'
    }
}

console.log(voterVerification(20, 123));

