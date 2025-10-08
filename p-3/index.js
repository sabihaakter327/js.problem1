// Input string
let str = ("programming").toLowerCase();

// Initialize vowel counter
let vowelCount = 0;

// Loop through each character
for (let char of str) {
    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
        vowelCount++;
    }
}

// Output
console.log("Vowels:", vowelCount);


// // Input string
// let str = ("hello world").toLowerCase();

// // Initialize vowel counter
// let vowelCount = 0;

// // Loop through each character
// for (let char of str) {
//     if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
//         vowelCount++;
//     }
// }

// // Output
// console.log("Vowels:", vowelCount);
