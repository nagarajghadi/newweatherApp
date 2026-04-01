// Array Methods
// push()
// Adds one or more elements to the end of an array and returns the new length of the array.

let arr = [1, 2, 3];
arr.push(4);
console.log(arr); // Output: [1, 2, 3, 4]

// pop()

// Removes the last element from an array and returns that element.

let arr1 = [1, 2, 3, 4];
let lastElement = arr1.pop();
console.log(arr1); // Output: [1, 2, 3]
console.log(lastElement); // Output: 4

// shift()
// Removes the first element from an array and returns that element.

let arr2 = [1, 2, 3, 4];
let firstElement = arr2.shift();
console.log(arr2); // Output: [2, 3, 4]
console.log(firstElement); // Output: 1

// unshift()
// Adds one or more elements to the beginning of an array and returns the new length of the array.

let arr3 = [1, 2, 3];
arr3.unshift(0);
console.log(arr3); // Output: [0, 1, 2, 3]

// concat()
// Merges two or more arrays. This method does not change the existing arrays but returns a new array.

let arr4 = [1, 2, 3];
let arr5 = [4, 5, 6];
let combined = arr4.concat(arr5);
console.log(combined.length);
console.log(combined); // Output: [1, 2, 3, 4, 5, 6]

// slice()
// Returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included).

let arr6 = [1, 2, 3, 4, 5];
let sliced = arr6.slice(1, 3);
console.log(sliced); // Output: [2, 3]

// splice()
// Changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

let arr8 = [1, 2, 3, 4, 5];
arr8.splice(2, 1, 99);
console.log(arr8); // Output: [1, 2, 99, 4, 5]

// First parameter (2): Starting index where modification begins
// Second parameter (1): Number of elements to remove from that position
// Third parameter (99): Element to insert at that position

// sort()
// Sorts the elements of an array in place and returns the sorted array.

let arr9 = [3, 1, 4, 1, 5, 9];
arr9.sort((a, b) => a - b);
console.log(arr9); // Output: [1, 1, 3, 4, 5, 9]

// The comparison function (a, b) => a - b:
// If result is negative, a comes before b
// If result is positive, b comes before a
// If result is zero, order remains unchanged
// In this case:
// When comparing 3 and 1: 3-1 = 2 (positive), so 1 comes before 3
// When comparing 4 and 1: 4-1 = 3 (positive), so 1 comes before 4  And so on...

// reverse()
// Reverses an array in place. The first array element becomes the last, and the last array element becomes the first.

let arr10 = [1, 2, 3, 4, 5];
arr10.reverse();
console.log(arr10); // Output: [5, 4, 3, 2, 1]

// join()
// Joins all elements of an array into a string.

let arr11 = [1, 2, 3, 4, 5];
let str = arr11.join("%");
console.log(str); 
console.log(typeof(str))

// split()
// Although split is a method for strings, it's often used in conjunction with arrays to convert a string into an array.

let str1 = "1@2@3@4@5";
let arr12 = str1.split("@");
console.log(arr12); // Output: [1, 2, 3, 4, 5]

// Arrow Functions
// Arrow functions are a more concise way to write function expressions in JavaScript. They are often used for their brevity and the fact that they do not bind their own 'this'.

// example

hello = () =>{
  console.log("This is Arrow Function");
};
hello();

// `this keyword`

// In JavaScript, the this keyword refers to the object it belongs to. Its value depends on where it is used:

// Method Context
// When a function is called as a method of an object, this refers to the object that the method is a property of.

const person = {
  name: "karan",
  greet: function () {
    console.log(this.name);
  },
};

person.greet(); // Logs 'karan'

// Object Method Borrowing
// this can be used to borrow methods from one object to another.

const obj1 = {
  name: "John",
  greet: function () {
    console.log(this.name);
  },
};

const obj2 = {
  name: "Jane",
};

obj2.greet = obj1.greet;
obj2.greet(); // Logs 'Jane'

// Arrow Functions Context
// Arrow functions do not have their own `this` context. Instead, they inherit this from the enclosing lexical context. This makes arrow functions particularly useful in situations where you want to preserve the this value from the surrounding code.

// function person3() {
//   this.age = 0;

//   setInterval(() => {
//     this.age++;
//     console.log(this.age);
//   }, 1000);
// }
// const person5 = new person3();
// This will increment `age` every second and log it to the console.

// Ternary Operator
// The ternary operator in JavaScript is a concise way to perform conditional operations. It’s often used as a shorthand for the if-else statement. The syntax for the ternary operator is:

// syntax
// condition ? expressionIfTrue : expressionIfFalse;

let isMember = true;
let discount = isMember ? 10 : 0;
console.log(discount); // Output: 10

// Here, if isMember is true, discount is set to 10. Otherwise, discount is set to 0.

// Ternary Operator in Function Calls:




function getFee(isMember) {
  return isMember ? "$2.00" : "$10.00";
}

console.log(getFee(true)); // Output: $2.00
console.log(getFee(false)); // Output: $10.00

// spread operator

// The spread operator in JavaScript, denoted by '...', allows you to spread out elements of an iterable (like an array) or properties of an object. It is a convenient and powerful syntax that helps to work with arrays and objects more efficiently.

const originalArray = ["Vikas", "Suresh", "Rajan", "Amit", "Raghu"];
const copiedArray = [...originalArray];
console.log(copiedArray); // Output: []
// In this example, copiedArray is a shallow copy of originalArray.

// Combining Arrays:
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const combinedArray = [...array1, ...array2];
console.log(combinedArray); // Output: [1, 2, 3, 4, 5, 6]

// Logical Operators

// Logical operators in JavaScript are used to perform logical operations on expressions, resulting in boolean values (true or false). The primary logical operators in JavaScript are && (AND), || (OR), and ! (NOT). These operators are essential for making decisions and controlling the flow of execution in your code.

// Logical AND (&&)
// The logical AND operator (&&) returns true if both operands are true. Otherwise, it returns false.

// Syntax:
// expr1 && expr2

// example

console.log(true && true); // Output: true
console.log(true && false); // Output: false
console.log(false && true); // Output: false
console.log(false && false); // Output: false

const age = 25;
const hasID = true;
const canEnterClub = age >= 21 && hasID;
console.log(canEnterClub); // Output: true (both conditions are true)

// Logical OR (||)
// The logical OR operator (||) returns true if at least one of the operands is true. If both operands are false, it returns false.

// Syntax:
// expr1 || expr2

// examples
console.log(true || true); // Output: true
console.log(true || false); // Output: true
console.log(false || true); // Output: true
console.log(false || false); // Output: false

const isWeekend = true;
const isHoliday = false;
const canRelax = isWeekend || isHoliday;
console.log(canRelax); // Output: true (one of the conditions is true)

// Logical NOT (!)
// The logical NOT operator (!) negates the value of its operand. If the operand is true, it returns false. If the operand is false, it returns true.

// examples
console.log(!true); // Output: false
console.log(!false); // Output: true

const isRaining = false;
const shouldTakeUmbrella = !isRaining;
console.log(shouldTakeUmbrella); // Output: true (negates the false value)

arr = [1, 2];

// map function
// The map function in JavaScript is a powerful array method that creates a new array populated with the results of calling a provided function on every element in the calling array. It does not change the original array; instead, it returns a new array.

// syntax for map()
// const newArray = array.map(callback(currentValue[, index[, array]]) {
//   return element for newArray
// }[, thisArg]);

// callback: A function that is called for every element of the array. Each time callback executes, the returned value is added to the new array.
// currentValue: The current element being processed in the array.
// index (optional): The index of the current element being processed in the array.
// array (optional): The array map was called upon.
// thisArg (optional): Value to use as this when executing callback.

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 700 },
];

const productNames = products.map((product) => product.price);
console.log(productNames); // Output: ['Laptop', 'Phone', 'Tablet']

// array of objects

const users = [
  { firstName: "John", lastName: "Doe" },
  { firstName: "Jane", lastName: "Smith" },
  { firstName: "Emily", lastName: "Jones" },
];

const fullNames = users.map((user) => `${user.firstName} ${user.lastName}`);
console.log(fullNames); // Output: ['John Doe', 'Jane Smith', 'Emily Jones']

// reduce function

// The reduce function in JavaScript is an array method that applies a function against an accumulator and each element in the array (from left to right) to reduce it to a single value. This function is particularly useful for operations like summing up elements, finding the maximum or minimum value, and more

// syntax
// array.reduce(callback(accumulator, currentValue[, index[, array]])[, initialValue])

// accumulator: The accumulator accumulates the callback's return values. It is the accumulated value previously returned in the last invocation of the callback, or initialValue, if supplied.
// currentValue: The current element being processed in the array.
// index (optional): The index of the current element being processed in the array.
// array (optional): The array reduce was called upon.
// initialValue (optional): A value to use as the first argument to the first call of the callback. If no initialValue is supplied, the first element in the array will be used and skipped. Calling reduce on an empty array without an initialValue will throw a TypeError

// filter function

// The filter function in JavaScript is an array method that creates a new array with all elements that pass the test implemented by the provided function. This is useful for extracting a subset of elements from an array based on some criteria.

// syntax
// array.filter(callback(element[, index[, array]])[, thisArg])

// callback: A function to test each element of the array. Return true to keep the element, false otherwise. It accepts three arguments:
// element: The current element being processed in the array.
// index (optional): The index of the current element being processed in the array.
// array (optional): The array filter was called upon.
// thisArg (optional): Value to use as this when executing callback.

// Filtering objects based on a property value
const students = [
  { name: "Alice", grade: 85 },
  { name: "Bob", grade: 92 },
  { name: "Charlie", grade: 88 },
  { name: "David", grade: 74 },
];
const passingStudents = students.filter((student) => student.grade >= 80);
console.log(passingStudents);
// Output:
// [
//   { name: 'Alice', grade: 85 },
//   { name: 'Bob', grade: 92 },
//   { name: 'Charlie', grade: 88 }
// ]

const filterProducts =  [
  {
    id: 1,
    name: "Laptop",
    price: 1000,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Phone",
    price: 500,
    category: "Electronics"
  },
  {
    id: 3,
    name: "Tablet",
    price: 700,
    category: "gadgets"
  },
]

const electronics =  filterProducts.filter((product) =>{
  return product.category === "gadgets"
})
console.log(electronics)



