/*****************************************************
 * STRING MANIPULATION FUNCTIONS
 *****************************************************/

/**
 * Reverse a String
 * This function takes a string and returns it reversed.
 */
function reverseString(str) {
  // Split the string into an array of characters
  const characters = str.split("");

  // Reverse the array
  const reversed = characters.reverse();

  // Join the characters back into a string
  return reversed.join("");
}

// Example
console.log(reverseString("JavaScript")); // tpircSavaJ


/**
 * Count Characters
 * This function returns the number of characters in a string.
 */
function countCharacters(str) {
  // The length property returns the total number of characters
  return str.length;
}

// Example
console.log(countCharacters("Hello World")); // 11


/**
 * Capitalize Words
 * This function capitalizes the first letter of every word.
 */
function capitalizeWords(sentence) {
  // Split the sentence into words
  const words = sentence.split(" ");

  // Capitalize the first letter of each word
  const capitalized = words.map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  // Join the words back into a sentence
  return capitalized.join(" ");
}

// Example
console.log(capitalizeWords("hello world from javascript"));
// Hello World From Javascript



/*****************************************************
 * ARRAY FUNCTIONS
 *****************************************************/

/**
 * Find Maximum
 * This function returns the largest number in an array.
 */
function findMaximum(arr) {
  // Math.max() finds the largest value
  return Math.max(...arr);
}

// Example
console.log(findMaximum([5, 10, 2, 20, 8])); // 20


/**
 * Find Minimum
 * This function returns the smallest number in an array.
 */
function findMinimum(arr) {
  // Math.min() finds the smallest value
  return Math.min(...arr);
}

// Example
console.log(findMinimum([5, 10, 2, 20, 8])); // 2


/**
 * Sum of Array
 * This function calculates the total sum of all numbers.
 */
function sumArray(arr) {
  // Reduce adds each number to the accumulator
  return arr.reduce((sum, current) => sum + current, 0);
}

// Example
console.log(sumArray([1, 2, 3, 4, 5])); // 15


/**
 * Filter Array
 * This function filters an array using a condition.
 */
function filterArray(arr, condition) {
  // The filter() method keeps elements that satisfy the condition
  return arr.filter(condition);
}

// Example: Keep only even numbers
console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));
// [2, 4, 6]



/*****************************************************
 * MATHEMATICAL FUNCTIONS
 *****************************************************/

/**
 * Factorial
 * This function calculates the factorial of a number.
 * Example: 5! = 5 × 4 × 3 × 2 × 1 = 120
 */
function factorial(n) {
  // Factorial is not defined for negative numbers
  if (n < 0) {
    return "Factorial is not defined for negative numbers.";
  }

  // 0! and 1! are both equal to 1
  if (n === 0 || n === 1) {
    return 1;
  }

  // Start with 1
  let result = 1;

  // Multiply result by every number from 2 to n
  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

// Example
console.log(factorial(5)); // 120


/**
 * Prime Number Check
 * This function checks whether a number is prime.
 */
function isPrime(num) {
  // Numbers less than 2 are not prime
  if (num < 2) {
    return false;
  }

  // Check divisibility from 2 up to the square root of the number
  for (let i = 2; i <= Math.sqrt(num); i++) {
    // If divisible, it's not prime
    if (num % i === 0) {
      return false;
    }
  }

  // If no divisors were found, the number is prime
  return true;
}

// Example
console.log(isPrime(17)); // true
console.log(isPrime(18)); // false


/**
 * Fibonacci Sequence
 * This function generates the Fibonacci sequence
 * up to a given number of terms.
 */
function fibonacci(terms) {
  // Create an array to store the sequence
  const sequence = [];

  // Handle invalid input
  if (terms <= 0) {
    return sequence;
  }

  // First Fibonacci number
  sequence.push(0);

  // If only one term is requested
  if (terms === 1) {
    return sequence;
  }

  // Second Fibonacci number
  sequence.push(1);

  // Generate the remaining terms
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

// Example
console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]