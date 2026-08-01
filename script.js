// Q1. Maximum of Three Numbers
// Write a program to accept three distinct numbers from the user and determine the maximum among them
// using standard conditional blocks.

// let find_maximum = (num1,num2,num3) =>{
//     if(num1>num2 && num1>num3){
//         return num1;
//     }
//     else if(num2>num1 && num2>num3){
//         return num2;
//     }
//     else{
//         return num3;
//     }

// }

// console.log(find_maximum(45,104,89))

// Q2. Basic Arithmetic Calculator
// Create a basic calculator program using a switch-case block that takes two numbers and an operator
//  character (+ , - , * , / )and performs the corresponding calculation.

// let num1 = 50;
// let num2 = 60;
// operator = "/"

// switch(operator){
//     case "+":
//         console.log(num1 + num2)
//         break;
//     case "-":
//         console.log(num1 - num2)
//         break;
//     case "*":
//         console.log(num1 * num2)
//         break;
//     case "/":
//         console.log(num1 / num2)
//         break;
//     default:
//         console.log("invalid operator")
// }


// Q3. Leap Year Checker
// Write a program that checks whether a given input year is a leap year or not according to standard calendar
// rules.

// let check = (number) =>{
//     if((number % 4 === 0 && number % 100 != 0 )|| number % 400 === 0 ){
//         console.log("Leap year");
//     }
//     else{
//         console.log("Not leap year");
//     }
// }

// check(2024)


// Q4. Student Grading Schema
// Read an integer student score (0–100) and assign letter grades: ≥90 is 'A', ≥80 is 'B', ≥70 is 'C', ≥60 is 'D', and
// below 60 is 'F'.

// let check_grade = (num) =>{
//     if(num >= 90){
//         console.log("A");
//     }
//     else if(num >= 80){
//         console.log("B");
//     }
//     else if(num >= 70){
//         console.log("C");
//     }
//     else if (num >= 60){
//         console.log("D");
//     }
//     else(
//         console.log("F")
//     )
// }

// check_grade(95)


// Q5. Days in a Month
// Take an integer representing a month (1–12) and print the total number of days in that specific month,
// handling standard non-leap configurations.

// let check = (num) => {
//     if(num == 1 || num == 3 || num == 5 || num == 7 || num == 8 || num == 10 || num == 12 ){
//         console.log(31);
//     }
//     else if (num == 2 ){
//         console.log(28);
//     }
//     else if ( num == 4 || num == 6 || num == 9 || num == 11){
//         console.log(30);
//     }
//     else{
//         console.log("invalid input")
//     }
// }
// check(12)

// <----------------------------- with arrow function-------------------->

//  let check = (num) => {

//     let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];


//     if(num>=0 && num<=12 ){
//         console.log("Month :",months[num-1]);
//     }
//     if(num==1 || num==3 || num==5 || num==7 || num==8 || num==10 || num==12 ){
//         console.log("Day 31");
//     }
//     else if (num==4 || num==6 || num==9 || num==11 ){
//         console.log("Day 30");
//     }
//     else if (num == 2){
//         console.log("Day 28");
//     }
//     else{
//         console.log("Invalid Input")
//     }

// }

// check(1)
// check(2)
// check(6)
// check(13)



// Q6. Character Classification
// Write a program to evaluate a single input character and classify whether it is a vowel, consonant, numeric
// digit, or special character.


// let check = (val) => {
//     if(val == "a" || val == "e" || val == "i" || val == "o" || val == "u" ){
//         console.log("Vowel");
//     }
//     else if(val == "b" || val == "c" || val == "d" || val == "f" || val == "g" || val == "h" || val == "j" || val == "k" || val == "l" || val == "m" || val == "n" || val == "p" || val == "q" || val == "r" || val == "s" || val == "t" || val == "v" || val == "w" || val == "x" || val == "y" || val == "z"){
//         console.log("Consonant");
//     }
//      else if(val>=0 && val<=9){
//         console.log("Numeric digit");
//     }
//     else if(val == "#" || val == "@" || val == "&" || val == "*" || val == "!"){
//         console.log("Special character")
//     }
//     else{
//         console.log("Invalid input")
//     }

// }
// check(9)
// check("#")
// check("A")
// check("b")



// <------------------------------------------------2. Iterative Statements (for, while, do-while)------------------------------------->

// Q7. Multiplication Tables
// Write a program to print the complete multiplication table of any given integer input up to a multiplier of 10

// <----------------------use for loop----------------------->

// let num = (val) =>{
//     console.log("Multiplication table of:",val);

//     for(let i=1; i<=10; i++)
//     console.log(val,"X",i,"=",val*i);
// }

// num(10)

// <----------------------use while loop----------------------->


// let num = (val) =>{
//     console.log("multiplication tabel of :",val)

//     let i=1;
//     while(i<=10){
//         console.log(val,"X",i,"=",val*i)
//         i++
//     }
// }

// num(7)



// Q8. Factorial Computation
// Write a iterative routine to calculate the absolute factorial of a given positive integer N using a standard
// while loop.


// let check_factorial = (N) =>{
//     console.log("Factorial of number:",N);

//    let fact = 1
//    let i = 1
//    while(i<=N){
//     fact *= i;
//     i++
//    }
//    console.log("Factorial:",fact);
// }
// check_factorial(5)


// Q9. Fibonacci Sequence Generator
// Generate and display the first N sequential numbers of the classic Fibonacci series starting from 0 and 1.

// let Fibonacci = (N) =>{
//     let a = 0;
//     let b = 1;

//     console.log("Fibonacci of :",N);
//     for (let i=1; i<=N; i++){
//         console.log(a)

//         let next = a+b;
//         a = b;
//         b = next;
//     }
// };

// Fibonacci(5)


// Q10. Sum of Digits
// Write a logical routine to strip and calculate the sum of all individual digits within a given integer (e.g., input 1234 yields 10 ).


// let sumOfDigits = (num) => {
//     let sum = 0;
//     let numstr = String(num);

//     for (let i=0; i<numstr.length; i++){
//         sum += Number(numstr[i]);
//     }
//     return sum;
// }
// console.log(sumOfDigits(1234))


// Q11. Prime Number Verifier
// Design a program to analyze an incoming integer and verify whether it qualifies structurally as a prime
// number

// let isprime = (num) =>{
//     if(num<=1){
//         return false;
//     }
//     if(num===2){
//         return true;
//     }
//     for(let i=2; i<num; i++){
//         if(num % i === 0){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(isprime(1))
// console.log(isprime(2))
// console.log(isprime(5))
// console.log(isprime(525))
// console.log(isprime(27))
// console.log(isprime(19))



// Q12. Nested Loop Star Pyramid
// Construct a program utilizing nested loops to print a right-angled triangular pattern of asterisks exactly as
// follows

// let triangle = (rows) => {
//     for (let i = 1; i <= rows; i++) {
//         let pattern = "";

//         for (let j = 1; j <= i; j++) {
//             pattern += "*";
//         }

//         console.log(pattern);
//     }
// };

// triangle(6);


// <-----------------------------------------------3.Array Operations & Methods------------------------------------->

// Q13. Second Largest Element
// Scan a raw integer array and extract the absolute second largest value without performing a full global sort of
// the dataset.

// const findSecondLargest = (arr) => {

//     let largest = arr[0];
//     let secondLargest = arr[0];

//     for (let i = 1; i < arr.length; i++) {

//         if (arr[i] > largest) {
//             secondLargest = largest;
//             largest = arr[i];
//         }
//         else if (arr[i] > secondLargest && arr[i] != largest) {
//             secondLargest = arr[i];
//         }

//     }

//     return secondLargest;
// }

// console.log(findSecondLargest([25, 10, 15, -20, -30, 29, 0]));



// Q14. In-Place Array Reversal
// Write an algorithm to completely reverse the order of elements within an array entirely in-place, using zero
// additional temporary arrays.


// let reversearray = (array) => {
//     console.log(array.reverse());
// }

// reversearray([1, 2, 3, 4, 5, 6, 7, 8, 9]);


// Q15. Element Frequency Counter
// Formulate a routine to count and print the explicit occurrence frequency of every distinct element present
// within an incoming array.

// let arr = ['a', 'b', 'a', 'c', 'b', 'c', 'a']
// let freq = {}
// for (let i of arr) {
//     if (freq[i]) {
//         freq[i]++;
//     }
//     else {
//         freq[i] = 1
//     }
// }
// console.log(freq);

// ........In-Short............

// let arr = ['a', 'b', 'a', 'c', 'b', 'c', 'a'];

// let freq = {};

// for (let i of arr) {
//     freq[i] = (freq[i] || 0) + 1;
// }

// console.log(freq);


// Q16. Zero Element Shift
// Given an integer array, shift every single zero value to the absolute end of the collection while carefully
// retaining the original relative structural order of all non-zero elements


// let arr = [0, 1, 0, 3, 12];

// let result = [];

// // Pehle non-zero elements add kare
// for (let i of arr) {
//     if (i !== 0) {
//         result.push(i);
//     }
// }

// // Phir jitne zero hain unhe end me add kare
// for (let i of arr) {
//     if (i === 0) {
//         result.push(i);
//     }
// }

// console.log(result);


// Q17. Duplicate Identification
// Write a program to scan an array, capture, and display all value occurrences that register as duplicate
// elements.

// let arr = [10, 20, 30, 20, 40, 10, 50];

// console.log("Duplicate elements are:");

// for (let i = 0; i < arr.length; i++) {

//     for (let j = i + 1; j < arr.length; j++) {

//         if (arr[i] === arr[j]) {
//             console.log(arr[i]);
//         }

//     }

// }


// Q18. Array Intersection Finder
// Given two distinct arrays, write a localized method to find and isolate common elements representing the
// structural intersection between them

// let arr1 = [10, 20, 30, 40];
// let arr2 = [20, 40, 50, 60];

// console.log("Common elements are:");

// for (let i = 0; i < arr1.length; i++) {

//     for (let j = 0; j < arr2.length; j++) {

//         if (arr1[i] === arr2[j]) {
//             console.log(arr1[i]);
//         }

//     }

// }

// Q18. Array Intersection Finder
// Given two distinct arrays, write a localized method to find and isolate common elements representing the
// structural intersection between them

// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [3, 4, 5, 6, 7];

// console.log("Common elements are:");

// for (let i = 0; i < arr1.length; i++) {

//     for (let j = 0; j < arr2.length; j++) {

//         if (arr1[i] === arr2[j]) {
//             console.log(arr1[i]);
//         }

//     }

// }


// <-----------------------------------------------4. String Manipulation & Logic------------------------------------->

// Q19. Case-Insensitive Palindrome Checker
// Verify whether a given string reads identically forwards and backwards, completely ignoring native casing and
// white space tokens

// let str = "Madam";

// let newStr = str.toLowerCase().replaceAll(" ", "");

// let reverseStr = "";

// for (let i = newStr.length - 1; i >= 0; i--) {
//     reverseStr = reverseStr + newStr[i];
// }

// if (newStr === reverseStr) {
//     console.log("Palindrome");
// }
// else {
//     console.log("Not Palindrome");
// }


// Q20. Vowel & Consonant Metrics
// Process a full textual sentence to compute and return the explicit count of all standard vowels and consonants
// contained within.

// let sentence = "Hello World";

// let vowels = 0;
// let consonants = 0;

// sentence = sentence.toLowerCase();

// for (let i = 0; i < sentence.length; i++) {

//     let ch = sentence[i];

//     if (ch >= 'a' && ch <= 'z') {

//         if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
//             vowels++;
//         }
//         else {
//             consonants++;
//         }

//     }

// }

// console.log("Vowels:", vowels);
// console.log("Consonants:", consonants);


// Q21. Word Order Reversal
// Write a routine to reverse the chronological order of individual words in a sentence string (e.g., "Hello
// World" transforms into  "World Hello" ).

// let sentence = "Hello World";

// let words = sentence.split(" ");

// let reverseSentence = "";

// for (let i = words.length - 1; i >= 0; i--) {
//     reverseSentence = reverseSentence + words[i] + " ";
// }

// console.log(reverseSentence);


// Q22. First Non-Repeating Character
// Locate and return the precise first character in an input string that does not repeat anywhere else within the
// text boundary.

// let str = "programming";

// for (let i = 0; i < str.length; i++) {

//     let count = 0;

//     for (let j = 0; j < str.length; j++) {

//         if (str[i] === str[j]) {
//             count++;
//         }

//     }

//     if (count === 1) {
//         console.log("First non repeating character:", str[i]);
//         break;
//     }

// }


// Q23. String Anagram Evaluation
// Determine if two separate incoming strings represent exact anagrams of each other, containing identical
// character distributions arranged differently

// let str1 = "listen";
// let str2 = "silent";

// str1 = str1.toLowerCase();
// str2 = str2.toLowerCase();

// let sortedStr1 = str1.split("").sort().join("");
// let sortedStr2 = str2.split("").sort().join("");

// if (sortedStr1 === sortedStr2) {
//     console.log("Anagram");
// }
// else {
//     console.log("Not Anagram");
// }


// Q24. Digit Extraction Extraction Pipeline
// Extract all numeric digit elements from an unformatted alphanumeric string and recombine them sequentially
// into a clean, standalone digital string.

// let str = "abc123xyz45";

// let result = "";

// for (let i = 0; i < str.length; i++) {

//     if (str[i] >= '0' && str[i] <= '9') {
//         result = result + str[i];
//     }

// }

// console.log(result);


// <-----------------------------------------------5. Mixed Architectural Challengesc------------------------------------->

// Q25. The Classic FizzBuzz Sequence
// Loop sequentially from integers 1 to 50. For exact multiples of 3, output "Buzz" . For numbers meeting both criteria, return "FizzBuzz" .

// for (let i = 1; i <= 50; i++) {

//     if (i % 3 === 0) {
//         console.log("Buzz");
//     }
//     else {
//         console.log(i);
//     }

// }

// Q26. String Collection Filtering & Capitalization
// Given an array of text strings, selectively strip out all records initiating with a vowel, capitalize the remaining
// string entries fully, and output the final array

// let arr = ["apple", "banana", "orange", "mango", "elephant"];

// let result = [];

// for (let i = 0; i < arr.length; i++) {

//     let first = arr[i][0].toLowerCase();

//     if (first !== "a" && first !== "e" && first !== "i" && first !== "o" && first !== "u") {
//         result.push(arr[i].toUpperCase());
//     }

// }

// console.log(result);


// Q27. Balanced Brackets Validator
// Examine a string comprised strictly of bracket delimiters (e.g., "{[()]}" ) and use systematic logic to
// determine if the enclosing structure is completely balanced and legally terminated.


// let str = "([{}])";

// let count = 0;

// for (let i = 0; i < str.length; i++) {

//     if (str[i] === "(" || str[i] === "{" || str[i] === "[") {
//         count++;
//     }

//     else {
//         count--;
//     }

// }

// if (count === 0) {
//     console.log("Balanced");
// }
// else {
//     console.log("Not Balanced");
// }





























































// let cal = (num1, num2, operator) => {
//     console.log("Calculating........")
//     setTimeout(() => {
//         console.log(operator(num1, num2));
//     }, 2000);

// }

// let add = (num1, num2) => {
//     return num1 + num2;
// }


// let sub = (num1, num2) => {
//     return num1 - num2;
// }


// let mult = (num1, num2) => {
//     return num1 * num2;
// }

// let div = (num1, num2) => {
//     return num2 !== 0 ? num1 / num2 : "Cannot divided by zero";
// }

// cal(300, 200, add)
