// problem one : reverse a string

function reverseString(str){
    let result = "";

    for (let i =str.length - 1; i>=0; i--){
        result = result += str[i];
    }
    return result;
}

console.log(reverseString("hello"))


//problem two count vowels in string

function countVowels(str){
    let count =0;
    let vowels = "aeiou";

    for(let i =0; i<str.length; i++){
        if(vowels.includes(str[i])){
            count++;
        }
    }
    return count;
}
console.log(countVowels("Rohoman"))

//problem three : check the palindrome

function isPalindrome(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  if (str === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("madam"))
console.log(isPalindrome("noon"))
console.log(isPalindrome("chhc"))

//Problem 4: Remove Duplicates from an Array

function removeDuplicates(arr) {
  let newArray = [];

  for (let i = 0; i < arr.length; i++) {
    if (!newArray.includes(arr[i])) {
      newArray.push(arr[i]);
    }
  }

  return newArray;
}
console.log(removeDuplicates("amarammache"))

//problem five: pingpong challange


function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

console.log(pingPong())

//Problem 6: Sum of All Numbers in an Array

function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

console.log(sumArray([1, 2, 3, 4, 5]));

//Problem 7: Find Even Numbers in an Array

function findEvenNumbers(arr) {
  let evens = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}

console.log(findEvenNumbers([1,45,44,7,8,9,65]))

//Problem 8: Capitalize First Letter of Each Word

function capitalizeWords(str) {
  let words = str.split(" ");

  for (let i = 0; i < words.length; i++) {
    words[i] =
      words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}

console.log(capitalizeWords('abdur rahaman'))

//Problem 9: Factorial of a Number

function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5))

//Problem 10: PingPong Challenge

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

console.log(pingPong())
