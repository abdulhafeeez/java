// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 2. Count Characters
function countChars(str) {
  return str.length;
}

// 3. Capitalize Words (first letter of each word)
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => {
      if (word.length === 0) return word;
      return word[0].toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}


// 4. Find Maximum and Minimum
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

// 5. Sum of Array
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
  // Or using reduce:
  // return arr.reduce((acc, val) => acc + val, 0);
}

// 6. Filter Array (based on a predicate function)
function filterArray(arr, predicate) {
  let result = [];
  for (let el of arr) {
    if (predicate(el)) {
      result.push(el);
    }
  }
  return result;
}


// 7. Factorial
function factorial(n) {
  if (n < 0) return null;  // undefined for negative
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 8. Prime Number Check
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

// 9. Fibonacci Sequence (generate up to a number of terms)
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  
  let seq = [0, 1];
  while (seq.length < n) {
    let len = seq.length;
    let next = seq[len - 1] + seq[len - 2];
    seq.push(next);
  }
  return seq;
}