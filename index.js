// Reverse a String: Write a function that reverses a given string.

function reserseString(string) {
  var reverse = string.split("").reverse().join("");
  console.log(reverse);
}

// Count Characters: Create a function that counts the number of characters in a string.
function countStringCaracters(string) {
  var count = string.length;
  console.log(count);
}

// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.

function capitalizeString(string) {
  var capitalized = string.toUpperCase();
  console.log(capitalized);
}

// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

function findMaxAndMinInArray(arr) {
  var max = Math.max(...arr);
  var min = Math.min(...arr);
  console.log("Max:", max, "Min:", min);
}

// Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumArrayElements(arr) {
  var sum = 0;
  for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
    console.log(sum);
  }
}

// Filter Array: Implement a function that filters out elements from an array based on a given condition.

function filterArrayElementsForEven(arr) {
  var evenArr = [];
  for (var i = 0; i < arr.length; i++) {
    if (evenNumbers(arr[i]) == true) {
      evenArr.push(arr[i]);
    }
  }
  console.log(evenArr);
}

// check if number is even

function evenNumbers(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

// Mathematical Functions:

// Factorial: Write a function to calculate the factorial of a given number.

function factorial(num) {
  if (num == 0 || num == 1) {
    console.log(1);
  } else {
    for (var i = num - 1; i >= 1; i--) {
      num = num * i;
    }
    console.log(num);
  }
}

// Prime Number Check: Create a function to check if a number is prime or not.
function isPrime(num) {
  if (num <= 1) console.log(false);
  for (var i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) console.log(false);
  }
  console.log(true);
}

// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )

function fibonacci(n) {
  var fib = [0, 1];
  for (var i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  console.log(fib.slice(0, n));
}

// Test cases

reserseString("hello");
reserseString("izou-dine");
reserseString("JavaScript");
reserseString("12345");
reserseString("racecar");

countStringCaracters("hello");
countStringCaracters("izou-dine");
countStringCaracters("JavaScript");
countStringCaracters("12345");
countStringCaracters("racecar");

capitalizeString("hello");
capitalizeString("izou-dine");
capitalizeString("JavaScript");

findMaxAndMinInArray([3, 1, 4, 1, 5, 9, 2, 6, 5]);
findMaxAndMinInArray([-10, -20, 0, 10, 20]);
findMaxAndMinInArray([100, 200, 300, 400, 500]);
findMaxAndMinInArray([1.5, 2.5, 3.5, 4.5]);
findMaxAndMinInArray([-1, -2, -3, -4, -5]);
findMaxAndMinInArray([42]);

sumArrayElements([1, 2, 3, 4, 5]);
sumArrayElements([-1, -2, -3, -4, -5]);
sumArrayElements([10, 20, 30]);
sumArrayElements([0.5, 1.5, 2.5]);
sumArrayElements([100]);
sumArrayElements([]);

filterArrayElementsForEven([2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15]);
filterArrayElementsForEven([1, 3, 5, 7, 9, 10]);

factorial(5);
factorial(0);
factorial(1);
factorial(10);
factorial(3);

isPrime(7);
isPrime(10);
isPrime(13);
isPrime(1);
isPrime(0);
isPrime(-5);

fibonacci(10);
fibonacci(0);
fibonacci(1);
fibonacci(5);
fibonacci(15);
