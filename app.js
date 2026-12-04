// ======================================JavaScript String Problems==========================
// 1. Lowercase Name
// Write a function that takes a name as input and returns it all in lowercase.

// let name = prompt("enter your name")

// console.log(name.toLowerCase());


// 2. Uppercase Shouting
// Convert a given string into uppercase to simulate shouting. Example: "hello" →
// "HELLO".

// let change = prompt("enter your name")

// console.log(change.toUpperCase());

// 3. Count Characters
// Given a string, return the number of characters in it.

// let change = prompt("enter your name")

// console.log(change.length);

// 4. First Character
// Write a function that returns the first character of a string using charAt().
 
// let change = prompt("enter your name")

// console.log(change.charAt(0));

// 5. Last Character       
// Return the last character of any string using .charAt() and .length.

// let change = prompt("enter your name")
// console.log(change.charAt(change.length - 1));


// 6. Find Position of Word
// Given a sentence, find the position (index) of the word "apple" using indexOf.

// let word = "apple is my favorite fruit. I like apple pie and apple juice.";
// console.log(word.indexOf("is")); // Output: 6

// 7. Extract First Word
// Use slice() and indexOf() to extract the first word from a sentence.

// let sentence = "JavaScript is very interesting";

// let firstWord = sentence.slice(0, sentence.indexOf(" "));

// console.log(firstWord);

// 8. Replace a Word
// Replace the word "bad" with "good" in a given sentence using replace().

// let bad = "JavaScript is a bad programming language.";

// let good = bad.replace("bad", "good");

// console.log(good);

// 9. Replace All Vowels
// Replace all occurrences of vowels in a string with "*" using replaceAll().
// let sentence = "JavaScript is a versatile programming language.";

// // let replacedSentence = sentence.replaceAll(/[aeiou]/gi, "*");
// let a = sentence.replaceAll("a","*")
// let e= sentence.replaceAll("e", "*")
// let i= sentence.replaceAll("i", "*")
// let o= sentence.replaceAll("o", "*")
// let u= sentence.replaceAll("u", "*")

// console.log(a);
// console.log(e);
// console.log(i);
// console.log(o);
// console.log(u);


// 10. Split Sentence into Words
// Convert a sentence into an array of words using split(" ").
// let sentence = "JavaScript is a versatile programming language.";

// let wordsArray = sentence.split(" ");
// console.log(wordsArray);

// 11. Capitalize First Letter
// Capitalize only the first letter of a given word.

// let word = "javascript";
// let capitalizedWord = word.charAt(0).toUpperCase() + word.slice(1);

// console.log(capitalizedWord);


// 12. Find Second Word
// Write a function that returns the second word of a sentence using split().
// let sentence = "JavaScript is a good programming language.";
// let words = sentence.split(" ");
// let secondWord = words[1];
// console.log(secondWord); // Output: "is"

// 13. Censor a Word
// Replace all instances of a bad word like "dumb" in a string with "****".
// let sentence = "JavaScript is a dumb programming language. I think dumb is not a good word.";
// let censoredSentence = sentence.replaceAll("dumb", "****");
// console.log(censoredSentence); // Output: "JavaScript is a **** programming language. I think **** is not a good word."

// 14. Count Words in Sentence
// Use .split() and .length to count how many words are in a sentence.
// let sentence = "JavaScript is a bad programming language.";
// let word = sentence.split(" ");
// console.log(word.length); // Output: 7

// 15. Check if Word Exists
// Return true if a specific word (e.g., "cat") exists in a string using indexOf.
// let sentence = "The cat is sleeping on the mat.";
// let wordToCheck = "cat";
// let exists = sentence.indexOf(wordToCheck) !== -1;
// console.log(exists); // Output: true


// 16. Extract Domain from Email
// Given an email address, extract and return the domain name (everything after @).
// let email = "123@example.com";
// let domain = email.split("@")[1];
// console.log(domain); // Output: "example.com"

// 17. Reverse Words in Sentence
// Given a sentence, split it into words, reverse the array, and join it back into a string.
// let sentence = "JavaScript is a good programming language.";
// let words = sentence.split(" ");
// let reverse = words.reverse();
// let reversed = reverse.join(" ");
// console.log(reversed);

// 18. Check Palindrome (Basic)
// Write a function that checks if a word is the same when reversed (ignore case).
// let word = "racecar";
// let isPalindrome = word === word.split("").reverse().join("").toLowerCase();
// console.log(isPalindrome);


// 19. Count Vowels
// Count how many vowels are in a given string using a loop and charAt.
// let sentence = "JavaScript is a good programming language.";
// let vowels = "aeiouAEIOU";
// let vowelCount = 0;

// for (let i = 0; i < sentence.length; i++) {
//     if (vowels.includes(sentence.charAt(i))) {
//         vowelCount++;
//     }
// }
// console.log(vowelCount);


// 20. Alternate Case Converter
// Convert a string to alternating case (e.g., "hello" → "HeLlO").
// let inputString = "hello";
// let alternateCaseString = "";

// for (let i = 0; i < inputString.length; i++) {
//     if (i % 2 === 0) {
//         alternateCaseString += inputString.charAt(i).toUpperCase();
//     } else {
//         alternateCaseString += inputString.charAt(i).toLowerCase();
//     }
// }
// console.log(alternateCaseString);

// ==========================================================================================