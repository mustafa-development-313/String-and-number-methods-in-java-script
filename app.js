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


// 22. Remove Duplicate Words
// Given a sentence, remove any repeated words (case-insensitive).
// let sentence = "Hello world hello JavaScript WORLD";

// let words = sentence.split(" ");
// let result = [];

// for (let i = 0; i < words.length; i++) {

//     if (result.join(" ").toLowerCase().indexOf(words[i].toLowerCase()) === -1) {
//         result.push(words[i]);
//     }
// }

// console.log(result.join(" "));


// 23. Mask Email Address
// Convert an email like john.doe@example.com to j***@example.com.

// let email = "john.doe@example.com";

// let position = email.indexOf("@");

// let result = email.charAt(0) + "***" + email.slice(position);

// console.log(result);// Output: "j***@example.com"

// 24. Find Most Frequent Word
// Return the word that appears most frequently in a paragraph.
// let paragraph = "JavaScript is a good programming language. JavaScript is versatile. I like JavaScript.";


// let words = paragraph.toLowerCase().split(" ");

// let mostFrequent = "";
// let maxCount = 0;

// for (let i = 0; i < words.length; i++) {

//     let count = 0;

//     for (let j = 0; j < words.length; j++) {

//         if (words[i] === words[j]) {
//             count++;
//         }
//     }

//     if (count > maxCount) {
//         maxCount = count;
//         mostFrequent = words[i];
//     }
// }

// console.log(mostFrequent);


// 25. Abbreviate a Full Name
// Given John Ronald Reuel Tolkien, return J.R.R.T. using split, charAt, and
// toUpperCase.

// let fullName = "John Ronald Reuel Tolkien";

// let nameParts = fullName.split(" ");
// let abbreviatedName = "";
// for (let i = 0; i < nameParts.length; i++) {
//     abbreviatedName += nameParts[i].charAt(0).toUpperCase() + ".";
// }

// console.log(abbreviatedName); // Output: "J.R.R.T."


// 26. Check if Anagram
// Write a function that checks whether two strings are anagrams (same letters, differentorder).
// let str1 = "listen";
// let str2 = "silent";
// let isAnagram = str1.split("").sort().join("") === str2.split("").sort().join("");
// console.log(isAnagram); // Output: true

// 27. Find All Word Positions
// Return all indices where a specific word occurs in a string (case-insensitive).
// let sentence = "JavaScript is a good programming language. JavaScript is versatile. I like JavaScript.";
// let wordToFind = "JavaScript";
// let indices = [];
// let lowerSentence = sentence.toLowerCase();
// let lowerWordToFind = wordToFind.toLowerCase();
// let index = lowerSentence.indexOf(lowerWordToFind);
// console.log(index);
// while (index !== -1) {
//     indices.push(index);
//     index = lowerSentence.indexOf(lowerWordToFind, index + 1);
// }

// 28. Reverse Each Word
// Given a sentence, reverse each word individually but keep them in the same order.
// let sentence = "JavaScript is a good programming language.";
// let words = sentence.split(" ");
// let reversedWords = words.map(word => word.split("").reverse().join(""));
// let reversedSentence = reversedWords.join(" ");
// console.log(reversedSentence); // Output: "tpircSavaJ si a doog gnimmargorp .egaugnal"


// 29. Smart Word Wrap
// Break a sentence into lines of a given character limit, wrapping on spaces (not in the
// middle of a word).
// let sentence = "JavaScript is a versatile programming language that can be used for both front-end and back-end development.";
// let limit = 30;
// let words = sentence.split(" ");
// let lines = [];
// let currentLine = "";
// let i = 0;
// while (i < words.length) {
//     if ((currentLine + words[i]).length <= limit) {
//         currentLine += words[i] + " ";
//     } else {
//         lines.push(currentLine.trim());
//         currentLine = words[i] + " ";
//     }
//     i++;
// }
// lines.push(currentLine.trim());



// 30. Find Longest Word
// Find and return the longest word in a sentence.
// let sentence = "JavaScript is a versatile programming language.";
// let words = sentence.split(" ");
// let longestWord = "";

// for (let i = 0; i < words.length; i++) {
//     if (words[i].length > longestWord.length) {
//         longestWord = words[i];
//     }
// }
// console.log(longestWord); // Output: "programming"


// 31. Censor Multiple Bad Words
// Given a list of bad words, replace each with "***" in a paragraph using replaceAll
// and a loop.

// let paragraph = "This is a bad and stupid example. Bad things are bad.";

// let badWords = ["bad", "stupid"];

// for (let i = 0; i < badWords.length; i++) {
//     paragraph = paragraph.replaceAll(badWords[i], "***");
// }

// console.log(paragraph); // Output: "This is a *** and *** example. *** things are ***."



// 32. Detect Repeated Characters
// Return all characters that appear more than once in a string.

// let word = "programming";
// let repeated = "";

// for (let i = 0; i < word.length; i++) {

//     if (word.indexOf(word[i]) !== word.lastIndexOf(word[i]) &&
//         repeated.indexOf(word[i]) === -1) {

//         repeated += word[i] + " ";
//     }
// }

// console.log(repeated);


// 33. Compress Repeating Characters
// Convert "aaabbbcc" to "a3b3c2".

// let input = "aaabbbcc";
// let compressed = "";
// let count = 1;

// for (let i = 0; i < input.length; i++) {
//     if (input[i] === input[i + 1]) {
//         count++;
//     } else {
//         compressed += input[i] + count;
//         count = 1;
//     }
// }

// console.log(compressed); // Output: "a3b3c2"


// 34. Check Password Strength
// Create a function that checks if a password string meets criteria (min 8 chars, contains
// number, uppercase, lowercase).

// function checkPassword(password) {

//     let hasNumber = false;
//     let hasUppercase = false;
//     let hasLowercase = false;

//     for (let i = 0; i < password.length; i++) {

//         if (password[i] >= "0" && password[i] <= "9") {
//             hasNumber = true;
//         }

//         if (password[i] >= "A" && password[i] <= "Z") {
//             hasUppercase = true;
//         }

//         if (password[i] >= "a" && password[i] <= "z") {
//             hasLowercase = true;
//         }
//     }

//     if (password.length >= 8 && hasNumber && hasUppercase && hasLowercase) {
//         return "Strong Password";
//     } else {
//         return "Weak Password";
//     }
// }

// console.log(checkPassword("Mustafa123"));


// 35. Extract Hashtags
// From a social media post, extract all words starting with #.

// let post = "Loving the #sunshine and #beach vibes! #vacation #fun";

// let words = post.split(" ");
// let hashtags = [];

// for (let i = 0; i < words.length; i++) {
//     if (words[i].startsWith("#")) {
//         hashtags.push(words[i]);
//     }
// }

// console.log(hashtags); // Output: ["#sunshine", "#beach", "#vacation", "#fun"]



// 36. CamelCase Converter
// Convert a sentence like "make this camel case" to "makeThisCamelCase".

// let sentence = "make this camel case";
// let words = sentence.split(" ");
// let camelCase = words[0].toLowerCase();

// for (let i = 1; i < words.length; i++) {
//     camelCase += words[i].charAt(0).toUpperCase() + words[i].slice(1);
// }
// console.log(camelCase); // Output: "makeThisCamelCase"


// 37. Parse CSV Line
// Given a CSV string like "name,age,email", return an array of values.
// let csvLine = "name,age,email";
// let values = csvLine.split(",");
// console.log(values); // Output: ["name", "age", "email"]


// 38. Custom Split Without Using split()
// Write a function that splits a string by a space character without using .split().

// let sentence = "JavaScript is a versatile programming language.";
// let words = [];
// let currentWord = "";
// for (let i = 0; i < sentence.length; i++) {
//     if (sentence[i] !== " ") {
//         currentWord += sentence[i];
//     } else {
//         words.push(currentWord);
//         currentWord = "";
//     }
// }
// words.push(currentWord);

// console.log(words); // Output: ["JavaScript", "is", "a", "versatile", "programming", "language."]


// 39. Format Phone Number
// Given a 10-digit string like "1234567890", return it in the format (123) 456-7890.

// let phoneNumber = "1234567890";
// let formattedNumber = `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6)}`;
// console.log(formattedNumber); // Output: "(123) 456-7890"

// 40. Detect Palindromes in Sentence
// Return all palindromic words in a sentence (e.g., "madam is at civic center" →
// ["madam", "civic"]).

// let sentence = "madam is at civic center";
// let words = sentence.split(" ");
// let palindromes = [];

// for (let i = 0; i < words.length; i++) {
//     let word = words[i];
//     let reversedWord = word.split("").reverse().join("");
//     if (word === reversedWord) {
//         palindromes.push(word);
//     }
// }
// console.log(palindromes); // Output: ["madam", "civic"]




// ================================================================================



// ==============================================🔢 JavaScript Number Problems=========================================

// 1. Round a Number
// Round the number 4.7 using Math.round().

// console.log(Math.round(4.7)); // Output: 5


// 2. Ceil a Decimal
// Use Math.ceil() to round 5.3 up to the next whole number.
// console.log(Math.ceil(5.3)); // Output: 6


// 3. Floor a Decimal
// Use Math.floor() to round 8.9 down to the previous whole number.
// console.log(Math.floor(8.9)); // Output: 8

// 4. Generate a Random Number (0–1)
// Create a function that returns a random number between 0 and 1 using
// Math.random().
// console.log(Math.random()); // Output: A random number between 0 and 1

// 5. Random Integer (0–9)
// Generate a random whole number between 0 and 9.
// console.log(Math.floor(Math.random() * 10)); // Output: A random integer between 0 and 9

// 6. Random Integer (1–100)
// Generate a random integer between 1 and 100.
// console.log(Math.floor(Math.random() * 100) + 1); // Output: A random integer between 1 and 100

// 7. Convert String to Integer
// Use parseInt() to convert the string "42" into a number.
// console.log(parseInt("42")); // Output: 42

// 8. Convert String to Float
// Use parseFloat() to convert "3.14159" into a floating point number.
// console.log(parseFloat("3.14159")); // Output: 3.14159

// 9. Round User Input
// Take a number from a form input, round it, and display the result on the page.

// const userInput = prompt("Enter a number:");
// const roundedNumber = Math.round(parseFloat(userInput));
// console.log(`Rounded number: ${roundedNumber}`); // Output: Rounded number: <rounded value>

// 10. Dice Simulator
// Simulate a 6-sided dice roll (returns a number between 1 and 6).
// console.log(Math.floor(Math.random() * 6) + 1); // Output: A random integer between 1 and 6

// 11. Temperature Rounding
// Round a temperature value (e.g., 36.6) to the nearest integer using Math.round().
// console.log(Math.round(36.6)); // Output: 37

// 12. Ceil Shopping Price
// If the product price is $9.25, use Math.ceil() to charge the user $10.
// console.log(Math.ceil(9.25)); // Output: 10



// 13. Parse and Add
// Convert two string numbers like "10" and "5.5" using parseInt() and
// parseFloat() and add them.
// console.log(parseInt("10") + parseFloat("5.5")); // Output: 15.5

// 14. Random Even Number (2–20)
// Generate a random even number between 2 and 20.
// const randomEven = Math.floor(Math.random() * 10) * 2 + 2;
// console.log(randomEven); // Output: A random even integer between 2 and 20

// 15. Check if Parsed Value is a Number
// Write a function that checks if parseInt(input) is a valid number (not NaN).
// function isValidNumber(input) {
//   const parsed = parseInt(input);
//   return !isNaN(parsed);
// }
// console.log(isValidNumber("42")); // Output: true
// console.log(isValidNumber("not a number")); // Output: false

// 16. Round All Prices in Array
// Given an array of prices with decimals, return a new array with all prices rounded.
// let prices = [9.99, 14.49, 3.75, 20.99];
// let roundedPrices = prices.map(price => Math.round(price));
// console.log(roundedPrices); // Output: [10, 14, 4, 21]

// 17. Simulate Coin Toss
// Use Math.random() to simulate a coin toss that returns "Heads" or "Tails".
// const coinToss = Math.random() < 0.5 ? "Heads" : "Tails";
// console.log(coinToss); // Output: "Heads" or "Tails"

// 18. Random Integer within Range (Min–Max)
// Create a function that returns a random integer between any two numbers (inclusive).
// function getRandomInteger(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }
// console.log(getRandomInteger(2, 20)); // Output: A random integer between 2 and 20

// 19. Extract Number from Text
// Use parseFloat() to extract the number from "Total: 45.90 USD".

// const total = parseFloat("Total: 45.90 USD".split(": ")[1]);

// 20. Round to Nearest 0.5
// Given a decimal number, round it to the nearest 0.5 (e.g., 4.3 → 4.5, 4.1 → 4.0).
// let num = 4.3;

// console.log(Math.round(num * 2) / 2);
// =======================================================================================================================